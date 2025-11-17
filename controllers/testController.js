const testUserController = (req, res) => {
  try {
    res.status(200).send({
      success: true,
      message: "Test User API",
    });
  } catch (error) {
    console.log("Error in Test API", error.message);
  }
};

export { testUserController };
