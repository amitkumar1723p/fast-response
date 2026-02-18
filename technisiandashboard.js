https://2ebe-2401-4900-8843-e501-c042-8627-4586-9227.ngrok-free.app


technician login -: auth / login
                   login by -: email, password

for to fetching count of activate - technicaian / summary - count - 1
exports.getTechnicianSummary1 = async (req, res) => {
    try {
        const technicianId = req.user._id;


        const totalWorkCount = await Work.countDocuments({
            assignedTechnician: technicianId,
        });

        const activeCount = await Work.countDocuments({
            assignedTechnician: technicianId,
            status: { $in: ["on_the_way", "inprogress", "dispatch"] },
        });


        const completedCount = await Work.countDocuments({
            assignedTechnician: technicianId,
            status: "ompleted",
        });


        const rejectedCount = await Work.countDocuments({
            assignedTechnician: technicianId,
            status: "rejected",
        });


        const completedWorks = await Work.find({
            assignedTechnician: technicianId,
            status: "completed",
        });

        const totalEarnings = completedWorks.reduce((sum, work) => {
            const invoiceTotal = work.invoice?.total || 0;
            const serviceCharge = work.serviceCharge || 0;
            return sum + invoiceTotal + serviceCharge;
        }, 0);


        res.status(200).json({
            technicianId,
            summary: {
                totalWorkCount,
                activeCount,
                completedCount,
                rejectedCount,
                totalEarnings,
            },
        });

    } catch (error) {
        console.error("Error fetching technician summary:", error);
        res.status(500).json({
            message: "Error fetching technician summary",
            error: error.message,
        });
    }
};





GET ALL WORK API; -  technicaian/summary

exports.getAllTechnicianWorks = async (req, res) => {
    try {
        const technicianId = req.user._id;


        const works = await Work.find({ assignedTechnician: technicianId })
            .populate("client", "firstName lastName phone email location")
            .populate("billId")
            .sort({ createdAt: -1 });

        if (!works.length) {
            return res.status(200).json({
                success: true,
                message: "No works assigned yet",
                works: [],
            });
        }


        const categorized = {
            completed: works.filter(w => w.status === "completed"),
            inProgress: works.filter(w => ["inprogress", "payment_done" || "confirm"].includes(w.status)),
            upcoming: works.filter(w => ["approved", "on_the_way", "open", "dispatch"].includes(w.status)),
            onHold: works.filter(w => ["onhold_parts", "rescheduled", "escalated"].includes(w.status)),
        };

        res.status(200).json({
            success: true,
            count: works.length,
            works,
            categorized,
        });
    } catch (error) {
        console.error(" Error fetching all technician works:", error);
        res.status(500).json({
            success: false,
            message: "Error fetching technician works",
            error: error.message,
        });
    }
};












import { baseApi } from './baseApi';

export const serviceApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        TechnicianDataCount: builder.query({
            query: (params) => ({
                url: 'technicaian/summary-count-1',
                params,
            }),
            keepUnusedDataFor: 30,
            refetchOnFocus: false,
        }),
    }),
}); 

export const {
    useTechnicianDataCountQuery
} = serviceApi;





