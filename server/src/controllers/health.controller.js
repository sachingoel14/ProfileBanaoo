export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "ProfileAI backend is running",
    data: {
      service: "ProfileAI API",
      status: "healthy",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development",
    },
  });
};