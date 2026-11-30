import { getProfileById, getAllProfiles } from "../services/profile.service.js";

export async function getProfile(req, res, next) {
  try {
    const { id } = req.params;

    const profile = await getProfileById(id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
}

export async function getProfiles(req, res, next) {
  try {
    const profiles = await getAllProfiles();

    return res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (error) {
    next(error);
  }
}