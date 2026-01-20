 

exports.bookTechnician = async (req, res) => {
  try {
    const {
      workId,
      technicianId,
      lat,
      lng,
      date,
      time,
      serviceType,
      serviceCharge,
      description,
    } = req.body;

    const userId = req.user._id;

    
    if (!mongoose.Types.ObjectId.isValid(workId))
      return res.status(400).json({ message: "Invalid Work ID" });

    if (!mongoose.Types.ObjectId.isValid(technicianId))
      return res.status(400).json({ message: "Invalid Technician ID" });

    if (lat == null || lng == null)
      return res.status(400).json({ message: "Coordinates required" });

    if (!date || !time)
      return res.status(400).json({ message: "Date and time are required" });

    const parsedDate = parseClientDate(date);
    if (!parsedDate)
      return res.status(400).json({ message: "Invalid date format (DD-MM-YYYY)" });

 
    parsedDate.objectDate.setHours(0, 0, 0, 0);

 
    const timeConflict = await Booking.findOne({
      technician: technicianId,
      date: parsedDate.objectDate,
      formattedTime: time,
      status: { $in: ["Requested", "approved", "on_the_way", "inprogress", "dispatch"] }
    });

    if (timeConflict) {
      return res.status(400).json({
        message: `Technician already booked on ${parsedDate.formatted} at ${time}`
      });
    }

    const lockedWork = await Work.findOneAndUpdate(
      {
        _id: workId,
        assignedTechnician: { $in: [null, undefined] }
      },
      {
        assignedTechnician: technicianId,
        status: "open"
      },
      { new: true }
    );

    if (!lockedWork) {
      return res.status(400).json({
        message: "This work has already been booked"
      });
    }

    const [client, technician] = await Promise.all([
      User.findById(userId).select("firstName address"),
      User.findById(technicianId).select("firstName")
    ]);

    if (!client)
      return res.status(404).json({ message: "Client not found" });

    if (!technician)
      return res.status(404).json({ message: "Technician not found" });

    const existingBooking = await Booking.findOne({
      user: userId,
      technician: technicianId,
      serviceType,
      status: { $in: ["Requested", "approved", "on_the_way", "inprogress", "dispatch"] }
    });

    if (existingBooking) {
      return res.status(400).json({
        message: `You already have an active booking with ${technician.firstName}`,
        bookingId: existingBooking._id
      });
    }

    const booking = await Booking.create({
      user: userId,
      technician: technicianId,
      serviceType,
      serviceCharge: Number(serviceCharge || 0),
      description,
      location: "",
      coordinates: { lat, lng },
      address: client.address || "Not available",
      date: parsedDate.objectDate,
      formattedDate: parsedDate.formatted,
      formattedTime: time,
      status: "open"
    });

    res.status(201).json({
      message: "Technician booked successfully",
      booking,
      work: lockedWork
    });

 
    getAddressFromCoordinates(lat, lng).then(address => {
      if (address) {
        Booking.updateOne(
          { _id: booking._id },
          { location: address.toLowerCase() }
        ).exec();

        Work.updateOne(
          { _id: workId },
          { location: address.toLowerCase() }
        ).exec();
      }
    });


    const technicianUser = await User.findById(technicianId).select("fcmToken");
if (technicianUser?.fcmToken) {
  await admin.messaging().send({
    token: technicianUser.fcmToken,
    notification: {
      title: "New Work Assigned",
      body: `You have received a new work request from ${client.firstName}`,
    },
    data: {
      type: "new_work",
      link: `work-${lockedWork.token}`,
    },
  });
}

const clientUser = await User.findById(userId).select("fcmToken");
if (clientUser?.fcmToken) {
  await admin.messaging().send({
    token: clientUser.fcmToken,
    notification: {
      title: "Requested",
      body: `Your technician ${technician.firstName} has been booked successfully`,
    },
    data: {
      type: "Requested",
      link: `work-${lockedWork.token}`,
    },
  });
}

    sendNotification(
      technicianId,
      "technician",
      "New Work Assigned",
      `You have received a new work request from ${client.firstName}`,
      "new_work",
      `work-${lockedWork.token}`
    );

    sendNotification(
      userId,
      "client",
      "Requested",
      `Your technician ${technician.firstName} has been booked successfully`,
      "Requested",
      `work-${lockedWork.token}`
    );

  } catch (err) {
    console.error("Book Technician Error:", err);
    return res.status(500).json({
      message: "Server error while booking technician"
    });
  }
};




   



        // Confrim Booking -----   Wrie Api Route like /ap/confrim-booking





  exports.createWork = async (req, res) => {
    try {
      const {
        serviceType,
        specialization,
        description,
        serviceCharge,
        technicianId,
        lat,
        lng,
        manualLocation,
        date
      } = req.body;

      const clientId = req.user._id;

      if (!serviceType || !specialization) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const client = await User.findById(clientId);
      if (!client) {
        return res.status(404).json({ message: "Client not found" });
      }


      const specs = Array.isArray(specialization)
        ? specialization.map(s => s.trim().toLowerCase())
        : specialization.split(",").map(s => s.trim().toLowerCase());


      const parsedDate = date ? parseClientDate(date) : null;
      if (date && !parsedDate) {
        return res.status(400).json({ message: "Invalid date format" });
      }

      if (parsedDate) parsedDate.objectDate.setHours(0, 0, 0, 0);


      let finalLat, finalLng;
      let resolvedLocation = "unknown";
      let savedManualLocation = null;


      if (lat != null && lng != null) {
        finalLat = lat;
        finalLng = lng;

        const name = await getAddressFromCoordinates(lat, lng);
        resolvedLocation = name ? name.toLowerCase() : "unknown";
      }


      else if (manualLocation) {
        const geo = await getCoordinatesFromAddress(manualLocation);

        if (!geo) {
          return res.status(400).json({
            message: "Unable to fetch coordinates from manual address",
          });
        }

        finalLat = geo.lat;
        finalLng = geo.lng;
        resolvedLocation = geo.displayName.toLowerCase();
        savedManualLocation = manualLocation;
      }


      else {
        return res.status(400).json({ message: "Location is required" });
      }


      const technicians = await User.find({
        role: "technician",
        specialization: { $in: specs },
      });

      if (!technicians.length) {
        return res.status(404).json({
          message: "No technician available for the selected specialization",
        });
      }


      let bookedTechIds = [];

      if (parsedDate) {
        const dayStart = new Date(parsedDate.objectDate);
        dayStart.setHours(0, 0, 0, 0);

        const dayEnd = new Date(parsedDate.objectDate);
        dayEnd.setHours(23, 59, 59, 999);

        const bookedWorks = await Work.find({
          date: { $gte: dayStart, $lte: dayEnd },
          assignedTechnician: { $ne: null },
          status: { $in: ["open", "approved", "dispatch", "inprogress"] },
        }).select("assignedTechnician");

        const bookedBookings = await Booking.find({
          date: { $gte: dayStart, $lte: dayEnd },
          status: { $in: ["Requested", "approved", "dispatch", "inprogress"] },
        }).select("technician");

        bookedTechIds = [
          ...bookedWorks.map(w => w.assignedTechnician.toString()),
          ...bookedBookings.map(b => b.technician.toString()),
        ];
      }


      const R = 6371;
      const matchingTechnicians = [];

      for (const tech of technicians) {
        if (!tech.coordinates?.lat || !tech.coordinates?.lng) continue;
        if (bookedTechIds.includes(tech._id.toString())) continue;

        const dLat = ((tech.coordinates.lat - finalLat) * Math.PI) / 180;
        const dLng = ((tech.coordinates.lng - finalLng) * Math.PI) / 180;

        const a =
          Math.sin(dLat / 2) ** 2 +
          Math.cos((finalLat * Math.PI) / 180) *
            Math.cos((tech.coordinates.lat * Math.PI) / 180) *
            Math.sin(dLng / 2) ** 2;

        const distance = R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

        if (distance <= 70) {
          matchingTechnicians.push({
            ...tech.toObject(),
            distanceInKm: distance.toFixed(2),
            employeeStatus: "available",
          });
        }
      }

      if (!matchingTechnicians.length) {
        return res.status(404).json({
          message: "No technician available for this location",
        });
      }


      let assignedTech = null;

      if (technicianId && mongoose.Types.ObjectId.isValid(technicianId)) {
        const validTech = matchingTechnicians.find(
          t => t._id.toString() === technicianId
        );

        if (!validTech) {
          return res.status(400).json({
            message: "Selected technician is already booked",
          });
        }

        assignedTech = technicianId;
      }


      const work = await Work.create({
        client: clientId,
        serviceType,
        specialization: specs,
        description,
        serviceCharge: serviceCharge || 0,

        location: resolvedLocation,
        manualLocation: savedManualLocation,
        coordinates: { lat: finalLat, lng: finalLng },

        assignedTechnician: assignedTech,
        status: "open",
        token: `REQ-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
        date: parsedDate ? parsedDate.objectDate : null,
        formattedDate: parsedDate ? parsedDate.formatted : null,
      });

      res.status(201).json({
        message: "Work request submitted successfully",
        work,
        matchingTechnicians,
      });

    } catch (err) {
      console.error("Work Creation Error:", err);
      res.status(500).json({ message: "Server error" });
    }
  };



  