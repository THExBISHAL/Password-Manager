import { useState } from "react";
import { toast } from "sonner";

function Manager() {
  const [website, setWebsite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newPass = { website, username, password };

    try {
      const res = await fetch("http://localhost:5000/api/newpass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPass),
      });

      const data = await res.json();

      toast(data.message, {
        description: "Bishal is the Boss",
        action: {
          label: "X",
        },
      });

      // Clear form fields
      setWebsite("");
      setUsername("");
      setPassword("");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="flex justify-center items-center h-full w-full my-30 overflow-hidden">
      {/* Wrap in form */}
      <form
        onSubmit={handleSubmit}
        className="p-12 rounded-2xl max-w-lg w-full flex flex-col items-center gap-6"
      >
        {/* Logo */}
        <h2 className="font-bold text-4xl text-center text-green-600 font-serif">
          &lt;<span className="text-black">Pass</span>Man/&gt;
        </h2>
        <p className="font-medium text-gray-700">
          Welcome Sir, Drop a gear and Disappear
        </p>

        {/* Website */}
        <input
          type="text"
          placeholder="Enter website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="border border-gray-400 p-3 rounded-lg w-full text-black"
        />

        {/* Username + Password */}
        <div className="grid grid-cols-2 gap-4 w-full">
          <input
            type="text"
            placeholder="Username or Number"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-gray-400 p-3 rounded-lg text-black"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-400 p-3 rounded-lg text-black"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 transition-colors text-white font-semibold px-6 py-3 rounded-lg w-full shadow-md"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default Manager;
