const express = require("express")
const cors = require("cors")
const app = express()
const { initalizeDatabase } = require("./db/db.connect")
const Hotel = require("./models/hotel.models")
app.use(cors())
app.use(express.json())

initalizeDatabase()

async function createHotel(newHotel){
try{
const hotel = new Hotel(newHotel)
const saveHotel = await hotel.save()
return saveHotel

} catch(error){
throw error
}
}

app.post("/hotels", async(req, res) => {
    try{
        const savedHotel = await createHotel(req.body)
        res.status(201).json({message: "hotel added successfully", hotel: savedHotel})

    }catch(error){
        res.status(500).json({error: "failed to add hotel."})
    }
})

//3. Create a function to read all hotels from the database. Console all the hotels. Use proper function and variable names.
//BE4.1_HW2 Question 1
async function readAllHotels(){
    try{
        const allHotels = await Hotel.find()
        return allHotels
    }catch(error){
        throw error
    }
}

app.get("/hotels", async (req, res) => {
    try{
        const hotel = await readAllHotels()
        if(hotel.length !== 0){
            res.json(hotel)
        } else{
            res.status(404).json({error: "no hotel found."})
        }

    }catch(error){
        res.status(500).json({error: "failed to fetch hotels."})
    }

})

//4. Create a function to read a hotel by its name ("Lake View"). Console the restaurant details of Lake View hotel. Use proper function and variable names

//BE4.1_HW2 Question 2
async function readHotelByName (hotelName){
    try{
        const byName = await Hotel.findOne({name: hotelName})
        return byName
    }catch(error){
        throw error
    }
}
//readHotelByName("Lake View")
app.get("/hotels/:hotelName", async (req, res) => {
    try{
        const hotel = await readHotelByName(req.params.hotelName)
        if(hotel.length !== 0){
            res.json(hotel)
        } else{
            res.status(404).json({error: "no hotel found."})
        }

    }catch(error){
        res.status(500).json({error: "failed to fetch hotels."})
    }

})

//5. Create a function to read all hotels which offers parking space. Console all the hotel details.

async function readByParkingSpace(){
    try{
        const byParkingSpace = await Hotel.find({isParkingAvailable: true})
    }catch(error){
        throw error
    }
}
readByParkingSpace()

//6. Create a function to read all hotels which has restaurant available. Console all the hotels.

async function readByRestaurant(){
    try{
        const byRestaurant = await Hotel.find({isRestaurantAvailable: true})
    }catch(error){
        throw error
    }
}
readByRestaurant()

//7. Create a function to read all hotels by category ("Mid-Range"). Console all the mid range hotels.

//BE4.1_HW2 Question 5
async function readHotelByCategory(hotelCategory){
    try{
            const byCategory = await Hotel.find({category: hotelCategory})
            return byCategory
    }catch(error){
        throw error
    }
}
//readHotelByCategory()
app.get("/hotels/category/:hotelCategory", async (req, res) => {
    try{
        const hotel = await readHotelByCategory(req.params.hotelCategory)
        if(hotel.length !== 0){
            res.json(hotel)
        } else{
            res.status(404).json({error: "no hotel found."})
        }

    }catch(error){
        res.status(500).json({error: "failed to fetch hotels."})
    }

})



//8. Create a function to read all hotels by price range ("$$$$ (61+)"). Console all the hotels.

async function readByPriceRange(){
    try{
        const byPriceRange = await Hotel.find({priceRange: "$$$$ (61+)"})
    }catch(error){
        throw error
    }
}
readByPriceRange()

//9. Create a function to read all hotels with 4.0 rating. Console the hotels.
//BE4.1_HW2 Question 4
async function readByRating(hotelRating){
    try{
        const byRating = await Hotel.find({rating: hotelRating})
        return byRating
    }catch(error){
        throw error
    }
}
//readByRating()
app.get("/hotels/rating/:hotelRating", async (req, res) => {
    try{
        const hotel = await readByRating(req.params.hotelRating)
        if(hotel.length !== 0){
            res.json(hotel)
        } else{
            res.status(404).json({error: "no hotel found."})
        }

    }catch(error){
        res.status(500).json({error: "failed to fetch hotels."})
    }

})



//10. Create a function to read a hotel by phone number ("+1299655890"). Console the hotel data.

//BE4.1_HW2 Question 3
async function readByPhNumber(phoneNumber){
    try{
        const byPhNumber = await Hotel.findOne({phoneNumber: phoneNumber})
        return byPhNumber
    }catch(error){
        throw error
    }
}
//readByPhNumber()
app.get("/hotels/directory/:phoneNumber", async (req, res) => {
    try{
        const hotel = await readByPhNumber(req.params.phoneNumber)
        if(hotel.length !== 0){
            res.json(hotel)
        } else{
            res.status(404).json({error: "no hotel found."})
        }

    }catch(error){
        res.status(500).json({error: "failed to fetch hotels."})
    }

})



//BE2.3_HW2
//BE2.3_HW2

//Question 1:

async function updateHotelById(hotelId, dataToUpdate){
    try{
        const updatedHotel = await Hotel.findByIdAndUpdate(hotelId, dataToUpdate, {new: true})
    }catch(error){
        console.log("Error in updating data: ", error)
    }
}
updateHotelById("68c9daaba6e5eacd4cb90e52", {checkOutTime: "11 AM"})

//Question 2:

async function updateHotelByName(hotelName, dataToUpdate){
    try{
        const updatedHotel = await Hotel.findOneAndUpdate({name: hotelName}, dataToUpdate, {new: true})
    }catch(error){
        console.log("Error in updating data: ", error)
    }
}
updateHotelByName("Sunset Resort", {rating: 4.2})

//Question 3:

async function udpateHotelByPhNo(hotelPhNo, dataToUpdate){
    try{
        const updatedHotel = await Hotel.findOneAndUpdate({phoneNumber: hotelPhNo}, dataToUpdate, {new: true})
    }catch(error){
        console.log("Error in updating data:", error)
    }
}
udpateHotelByPhNo("+1234567890", {phoneNumber: "+1997687392"})

//BE2.4_HW2
//BE2.4_HW2

//question 1:

async function deleteHotelById(hotelId){
    try{
        const deleteHotel = await Hotel.findByIdAndDelete(hotelId)
    }catch(error){
        console.log("Error while deleting", error)
    }
}
deleteHotelById ("68c87f13fd6ecd6d32356601")

//question 2:

async function deleteHotelByPhoneNumber(hotelNumber){
    try{
        const deleteHotel = await Hotel.findOneAndDelete({phoneNumber: hotelNumber})
    }catch(error){
        console.log("error while deleting", error)
    }
}
deleteHotelByPhoneNumber("+1997687392")

async function deleteHotel(hotelId){
    try{
        const deletedHotel = await Hotel.findByIdAndDelete(hotelId)
        return deletedHotel
    }catch(error){
        console.log(error)
    }
}

app.delete("/hotels/:hotelId", async(req, res) => {
    try{
        const deletedHotel = await deleteHotel(req.params.hotelId)
        if(deletedHotel){
            res.status(200).json({message: "hotel deleted successfully."})
        }

    }catch(error){
        res.status(500).json({error: "failed to delete hotel."})
    }
})

async function updateHotel(hotelId, dataToUpdate){
    try{
        const updatedHotel = await Hotel.findByIdAndUpdate(hotelId, dataToUpdate, {new: true})
        return updatedHotel
    }catch(error){
        console.log("error while updating the hotel", error)
    }
}

app.post("/hotels/:hotelId", async(req, res) => {
    try{
        const updatedHotel = await updateHotel(req.params.hotelId, req.body)
        if(updatedHotel){
            res.status(200).json({message: "hotel updated successfully", updatedHotel: updatedHotel})
        } else{
            res.status(404).json({error: "hotel not found."})
        }
        
    }catch(error){
        res.status(500).json({error: "failed to update hotel."})
    }
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`server is running on the port ${PORT}`)
})