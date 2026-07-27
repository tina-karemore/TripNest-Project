const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });


router
.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.createListing)
);
// .post(upload.single('listing[image]'),(req,res)=>{
//     res.send(req.file);
// })

//New Route
router.get("/new",isLoggedIn,listingController.renderNewForm);


//Search route
router.get("/search",async(req,res)=>{
    const{country} =req.query;

    try{
        const allListings = await Listing.find({
            country:{$regex: new RegExp(country,"i")}
        });
        const allCountries = await Listing.distinct("country");
        const listingsCount = allListings.length;
        res.render("listings/index",{allListings,allCountries,listingsCount});
    }
    catch(err){
        console.log(err);
        res.status(500).send("Server error");
    }
});

// //ai route
// router.post(
//     "/ai-search",
//     wrapAsync(listingController.aiSearch)
// );

router
.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.updateListing)
)
.delete(
    isLoggedIn,
    isOwner,
   wrapAsync(listingController.destroyListing));


 //Edit Route
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm)
    );

module.exports = router;