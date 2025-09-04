import Password from "../Model/pass.js";

export const savePassword = async (req, res) => {
  const { website, username, password } = req.body;
  try {
    const Pass = await Password.create({ website, username, password });
    res.status(201).json({ Pass, message: "Password Saved Successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getPassword = async (req, res) => {
  try {
    const passwords = await Password.find();
    res.status(201).json(passwords);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const editPassword = async (req, res) => {
  const { id, website, username, password } = req.body;
  try {
    const updatedPassword = await Password.findByIdAndUpdate(
      id,
      { website, username, password },
      { new: true }
    );
    return res
      .status(200)
      .json({ updatedPassword, message: "Password Edited Successfully" });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

export const deletePassword = async (req, res) => {
  try {
    const { id } = req.params;
    await Password.findByIdAndDelete(id);
    res.status(200).json({ message: "Password Deleted Successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
