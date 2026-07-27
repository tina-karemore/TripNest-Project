const Listing = require("../models/listing");
const ai = require("../utils/gemini");

module.exports.index = async (req,res) => {
    const allListings = await Listing.find({});
    // const allCountries = await Listing.distinct("country");
    const listingsCount = allListings.length;  
    res.render("listings/index.ejs",{allListings,listingsCount});
    };

module.exports.renderNewForm = (req,res)=>{
    res.render("listings/new.ejs");
};

module.exports.showListing=async(req,res) => {
    let {id} =req.params;
    const listing = await Listing.findById(id)
    .populate({
        path:"reviews",
        populate:{
        path:"author",
    }})
    .populate("owner");
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs",{listing});
};

module.exports.createListing =async(req,res,next)=>{
     let url = req.file.path;
     let filename = req.file.filename;
     
     const newListing = new Listing(req.body.listing);
     newListing.owner=req.user._id;

    if (req.file) {
    newListing.image = { url: req.file.path, filename: req.file.filename };
    }

     await newListing.save();
     req.flash("success","New Listing Created!");
     res.redirect("/listings");
 };

 module.exports.renderEditForm =async(req,res)=>{
    let {id} =req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl =listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/h_250,w_350");
    res.render("listings/edit.ejs",{listing, originalImageUrl});
 };

 module.exports.updateListing = async(req,res)=>{
    let { id } = req.params;
    let updatedData={...req.body.listing};

    const listing =await Listing.findById(id);
    if (typeof req.file!== "undefined") {
    updatedData.image = {
    url: req.file.path,
    filename: req.file.filename,
    };
}


    await Listing.findByIdAndUpdate(id,updatedData);
    req.flash("success","Listing Updated!");
    res.redirect(`/listings/${id}`); // insert the value of id here
 };

 module.exports.destroyListing =async(req,res)=>{
    let { id }= req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","Listing Deleted!");
    res.redirect("/listings");
 };

//  module.exports.aiSearch = async (req, res) => {
//     const { query } = req.body;

//     console.log("User Query:", query);

//     res.send(query);
// };
