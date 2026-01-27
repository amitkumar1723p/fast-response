

ye client ko tracking k liye h 
api/track-technician/:workId
exports.trackTechnician = async (req, res) => {
  try {
    const { workId } = req.params;
    const work = await Work.findById(workId).populate("assignedTechnician");

    if (!work || !work.assignedTechnician) {
      return res.status(404).json({ message: "Technician not assigned yet" });
    }

    const technician = work.assignedTechnician;
    const client = await User.findById(work.client);


    const clientLat = work.coordinates?.lat || client.coordinates?.lat;
    const clientLng = work.coordinates?.lng || client.coordinates?.lng;

    if (
      !technician.coordinates?.lat ||
      !technician.coordinates?.lng ||
      !clientLat ||
      !clientLng
    ) {
      return res.status(400).json({
        message: "Missing coordinates for route calculation",
      });
    }

    const googleKey = process.env.GOOGLE_MAPS_API_KEY;
    const origin = `${technician.coordinates.lat},${technician.coordinates.lng}`;
    const destination = `${clientLat},${clientLng}`;

    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&mode=driving&alternatives=true&key=${googleKey}`;

    const response = await axios.get(url);
    const data = response.data;

    if (data.status !== "OK") {
      return res.status(400).json({
        message: `Google Directions API error: ${data.status}`,
      });
    }

 
    const selectedRouteIndex = work.selectedRouteIndex ?? 0;

    const route = data.routes[selectedRouteIndex];
    const leg = route.legs[0];

    const etaSeconds = leg.duration.value;
    const distanceText = leg.distance.text;
    const minutes = Math.round(etaSeconds / 60);

    res.status(200).json({
      technician: {
        name: technician.name,
        coordinates: technician.coordinates,
        lastUpdate: technician.lastLocationUpdate,
        liveStatus: work.status,
      },
      client: {
        name: client.name,
        coordinates: { lat: clientLat, lng: clientLng },
      },

      eta: `${minutes} minutes`,
      distance: distanceText,


      polyline: route.overview_polyline.points,

      allRoutes: data.routes.map((r, i) => ({
        index: i,
        summary: r.summary,
        distance: r.legs[0].distance.text,
        duration: r.legs[0].duration.text,
      })),
    });

  } catch (err) {
    console.error("Track Technician Error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};


//=-------
-----api/work/update-location
exports.updateLocation = async (req, res) => {
  try {
    const { lat, lng } = req.body;
    const technicianId = req.user._id;
  // const workId= req.params.workId;
    if (!lat || !lng)
      return res.status(400).json({ message: "Latitude and longitude required" });

   
    const work = await Work.findOne({
      assignedTechnician: technicianId,
       
      status: { $in: ["approved", "on_the_way", "inprogress", "dispatch"] },
    }).populate("client", "name phone email coordinates serviceType token");

    if (!work) {
      return res.status(403).json({
        message: "You cannot update location until the work is approved.",
      });
    }


    const technician = await User.findByIdAndUpdate(
      technicianId,
      {
        coordinates: { lat, lng },
        lastLocationUpdate: new Date(),
        onDuty: true,
      },
      { new: true }
    );

    if (work.status === "approved") {
      work.status = "dispatch";
      await work.save();
    }

 
    if (global.io) {
      global.io.emit(`track-${technicianId}`, {
        lat,
        lng,
        time: Date.now(),
        workId: work._id,
      });
    }

 await sendNotification(
  work.client._id,
  "client",
  "Technician on the way",
  `Technician has started your work: ${work.serviceType}`,
  "technician_on_the_way",
  `work${work.token}`
);
await sendNotification(
  work.assignedTechnician,
  "technician",
  "Job Started",
  `You have started: ${work.serviceType}`,
  "technician_on_the_way",
  `work${work.token}`
);

    const technicianUser = await User.findById(technicianId).select("fcmToken");
if (technicianUser?.fcmToken) {
  await admin.messaging().send({
    token: technicianUser.fcmToken,
    notification: {
      title: "Navigate Started",
      body: `You are started the direction navigate for  ${work._id.token}`,
    },
    data: {
      type: "technician_on_the_way",
      link: `work-${lockedWork.token}`,
    },
  });
}
const clientUser = await User.findById(work.client._id).select("fcmToken");
if (clientUser?.fcmToken) {
  await admin.messaging().send({
    token: clientUser.fcmToken,
    notification: {
      title: "Technician on the way",
      body: `Your technician ${technicianId.firstName} has been booked successfully`,
    },
    data: {
      type: "technician_on_the_way",
      link: `work-${work.token}`,
    },
  });
}
    res.status(200).json({
      message: "Technician location updated and status set to 'on_the_way'.",
      workStatus: work.status,
    });

  } catch (err) {
    // console.error("Update Location Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};









   write soket code


















const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "https://whimsical-fenglisu-4a7b67.netlify.app"
    ],
    credentials: true,
  }
});
module.exports.io = io;

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});










API7


   DISPATCH TECHNISON 
exports.updateLocation = async (req, res) => {
  try {
    const { lat, lng } = req.body;
    const technicianId = req.user._id;
  // const workId= req.params.workId;
    if (!lat || !lng)
      return res.status(400).json({ message: "Latitude and longitude required" });

   
    const work = await Work.findOne({
      assignedTechnician: technicianId,
       
      status: { $in: ["approved", "on_the_way", "inprogress", "dispatch"] },
    }).populate("client", "name phone email coordinates serviceType token");

    if (!work) {
      return res.status(403).json({
        message: "You cannot update location until the work is approved.",
      });
    }


    const technician = await User.findByIdAndUpdate(
      technicianId,
      {
        coordinates: { lat, lng },
        lastLocationUpdate: new Date(),
        onDuty: true,
      },
      { new: true }
    );

    if (work.status === "approved") {
      work.status = "dispatch";
      await work.save();
    }

 
    if (global.io) {
      global.io.emit(`track-${technicianId}`, {
        lat,
        lng,
        time: Date.now(),
        workId: work._id,
      });
    }

 await sendNotification(
  work.client._id,
  "client",
  "Technician on the way",
  `Technician has started your work: ${work.serviceType}`,
  "technician_on_the_way",
  `work${work.token}`
);
await sendNotification(
  work.assignedTechnician,
  "technician",
  "Job Started",
  `You have started: ${work.serviceType}`,
  "technician_on_the_way",
  `work${work.token}`
);

    const technicianUser = await User.findById(technicianId).select("fcmToken");
if (technicianUser?.fcmToken) {
  await admin.messaging().send({
    token: technicianUser.fcmToken,
    notification: {
      title: "Navigate Started",
      body: `You are started the direction navigate for  ${work._id.token}`,
    },
    data: {
      type: "technician_on_the_way",
      link: `work-${lockedWork.token}`,
    },
  });
}
const clientUser = await User.findById(work.client._id).select("fcmToken");
if (clientUser?.fcmToken) {
  await admin.messaging().send({
    token: clientUser.fcmToken,
    notification: {
      title: "Technician on the way",
      body: `Your technician ${technicianId.firstName} has been booked successfully`,
    },
    data: {
      type: "technician_on_the_way",
      link: `work-${work.token}`,
    },
  });
}
    res.status(200).json({
      message: "Technician location updated and status set to 'on_the_way'.",
      workStatus: work.status,
    });

  } catch (err) {
    // console.error("Update Location Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.trackTechnician = async (req, res) => {
  try {
    const { workId } = req.params;
    const work = await Work.findById(workId).populate("assignedTechnician");

    if (!work || !work.assignedTechnician) {
      return res.status(404).json({ message: "Technician not assigned yet" });
    }

    const technician = work.assignedTechnician;
    const client = await User.findById(work.client);


    const clientLat = work.coordinates?.lat || client.coordinates?.lat;
    const clientLng = work.coordinates?.lng || client.coordinates?.lng;

    if (
      !technician.coordinates?.lat ||
      !technician.coordinates?.lng ||
      !clientLat ||
      !clientLng
    ) {
      return res.status(400).json({
        message: "Missing coordinates for route calculation",
      });
    }

    const googleKey = process.env.GOOGLE_MAPS_API_KEY;
    const origin = `${technician.coordinates.lat},${technician.coordinates.lng}`;
    const destination = `${clientLat},${clientLng}`;

    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&mode=driving&alternatives=true&key=${googleKey}`;

    const response = await axios.get(url);
    const data = response.data;

    if (data.status !== "OK") {
      return res.status(400).json({
        message: `Google Directions API error: ${data.status}`,
      });
    }

 
    const selectedRouteIndex = work.selectedRouteIndex ?? 0;

    const route = data.routes[selectedRouteIndex];
    const leg = route.legs[0];

    const etaSeconds = leg.duration.value;
    const distanceText = leg.distance.text;
    const minutes = Math.round(etaSeconds / 60);

    res.status(200).json({
      technician: {
        name: technician.name,
        coordinates: technician.coordinates,
        lastUpdate: technician.lastLocationUpdate,
        liveStatus: work.status,
      },
      client: {
        name: client.name,
        coordinates: { lat: clientLat, lng: clientLng },
      },

      eta: `${minutes} minutes`,
      distance: distanceText,


      polyline: route.overview_polyline.points,

      allRoutes: data.routes.map((r, i) => ({
        index: i,
        summary: r.summary,
        distance: r.legs[0].distance.text,
        duration: r.legs[0].duration.text,
      })),
    });

  } catch (err) {
    console.error("Track Technician Error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};


router.patch('/work/update-location',protect,updateLocation);

 
 
router.get('/track-technician/:workId',protect,trackTechnician)
