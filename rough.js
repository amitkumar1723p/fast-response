 exports.cancelOrder = async (req, res) => {
  try {
    const clientId = req.user._id;
    const { workId } = req.params;
    const { cancelReason } = req.body;

    if (!cancelReason) {
      return res.status(400).json({
        success: false,
        message: "Cancel reason is required",
      });
    }

    const work = await Work.findById(workId);

    if (!work) {
      return res.status(404).json({
        success: false,
        message: "Work not found",
      });
    }

    
    if (work.client.toString() !== clientId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to cancel this order",
      });
    }

  
    work.status = "cancelled";
    work.cancelReason = cancelReason;
    work.cancelledBy = "client";
    work.cancelledAt = new Date();
      emitWorkStatus(work);
    await work.save();

    

    // await sendNotification(
    //   work.technician,
    //   "technician",
    //   "Order Cancelled",
    //   `Client has cancelled the order. Reason: ${cancelReason}`,
    //   "order_cancelled",
    //   `work-${work._id}`
    // );

    // const technicianUser = await User.findById(work.technician).select(
    //   "fcmToken"
    // );

    // if (technicianUser?.fcmToken) {
    //   await admin.messaging().send({
    //     token: technicianUser.fcmToken,
    //     notification: {
    //       title: "Order Cancelled",
    //       body: `Client cancelled the order. Reason: ${cancelReason}`,
    //     },
    //     data: {
    //       type: "ORDER_CANCELLED",
    //       link: `work-${work._id}`,
    //     },
    //   });
    // }

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


https://3c9c-2401-4900-8842-428-b8a3-1cc0-513b-68f0.ngrok-free.app/api/cancel-order

/re-order/:workId
exports.rescheduleOrder = async (req, res) => {
  try {
    const clientId = req.user._id;
    const { workId } = req.params;
    const { date } = req.body;

    const work = await Work.findById(workId);

    if (!work) {
      return res.status(404).json({
        success: false,
        message: "Work not found",
      });
    }

    if (work.client.toString() !== clientId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to reschedule this order",
      });
    }

    const oldTechnicianId = work.technician || work.assignedTechnician;

    // ✅ Update same work
    work.status = "rescheduled";
    work.rescheduledAt = new Date();
    work.date = new Date(date); // 👈 new selected date
    work.technician = null; // 👈 remove old technician
    work.assignedTechnician = null;

    await work.save();

    // ✅ Notify old technician
    if (oldTechnicianId) {
      const message =
        "Client has rescheduled this job. This job is no longer active.";

      await sendNotification(
        oldTechnicianId,
        "technician",
        "Job Rescheduled",
        message,
        "job_rescheduled",
        `work-${work._id}`
      );

      const technicianUser = await User.findById(oldTechnicianId).select(
        "fcmToken"
      );

      if (technicianUser?.fcmToken) {
        await admin.messaging().send({
          token: technicianUser.fcmToken,
          notification: {
            title: "Job Rescheduled",
            body: message,
          },
          data: {
            type: "JOB_RESCHEDULED",
            workId: work._id.toString(),
          },
        });
      }
    }

    // ✅ Return same work (NO redirect)
    return res.status(200).json({
      success: true,
      message: "Work rescheduled successfully",
      workId: work._id,
      workData: {
        serviceType: work.serviceType,
        specialization: work.specialization,
        description: work.description,
        serviceCharge: work.serviceCharge,
        lat: work.coordinates?.lat,
        lng: work.coordinates?.lng,
        manualLocation: work.manualLocation,
        date: work.date,
        status: work.status,
      },
    });

  } catch (err) {
    console.error("Reschedule Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
