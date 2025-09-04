import { MdModeEditOutline } from "react-icons/md";
import { AiFillDelete } from "react-icons/ai";
import { useEffect, useState } from "react";
import { toast } from "sonner";

function Password() {
  const [passwords, setPasswords] = useState([]);
  const [reload, setReload] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    website: "",
    username: "",
    password: "",
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/passwords")
      .then((res) => res.json())
      .then((data) => setPasswords(data))
      .catch((err) => console.error("Error fetching passwords:", err));
  }, [reload]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditClick = (p) => {
    setEditing(p._id);
    setFormData({
      website: p.website,
      username: p.username,
      password: p.password,
    });
  };

  const handleEditSubmit = async (e, id) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `http://localhost:5000/api/passwords/edit/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, ...formData }),
        }
      );
      const data = await res.json();
      toast(data.message, {
        description: "Bishal is the Boss",
        action: {
          label: "X",
        },
      });
      setEditing(null);
      setReload((prev) => !prev);
    } catch (err) {
      console.error("Error updating password:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/passwords/delete/${id}`, {
        method: "DELETE",
      });
      setPasswords((prev) => prev.filter((p) => p._id !== id));
      toast("Password deleted", {
        description: "Bishal is the Boss",
        action: {
          label: "X",
        },
      });
    } catch (err) {
      console.error("Error deleting password:", err);
    }
  };

  return (
    <div className=" w-full max-w-full overflow-x-hidden box-border min-h-screen">
      <div className="max-w-4xl w-full mx-auto px-5">
        {/* Heading */}
        <div className="flex flex-col justify-center py-5 gap-2 items-center">
          <h2 className="font-bold md:text-3xl text-2xl">
            &lt;All Passwords/&gt;
          </h2>
          <p className="font-medium">
            ~~~ {passwords.length} Password(s) Saved ~~~
          </p>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-8 my-5">
          {passwords.length > 0 ? (
            passwords.map((p) => (
              <article
                key={p._id}
                className="w-full text-xl border p-4 rounded-lg shadow-sm bg-green-200 overflow-hidden"
              >
                {editing === p._id ? (
                  <form
                    onSubmit={(e) => handleEditSubmit(e, p._id)}
                    className="flex flex-col gap-3"
                  >
                    <p className="py-1 flex gap-5 items-center">
                      <span className="font-bold">Website: </span>
                      <input
                        type="text"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        className="p-1 w-full"
                      />
                    </p>
                    <p className="py-1 flex gap-5 items-center">
                      <span className="font-bold">Username: </span>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="p-1 w-full"
                      />
                    </p>
                    <p className="py-1 flex gap-5 items-center">
                      <span className="font-bold">Password: </span>
                      <input
                        type="text"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="p-1 w-full"
                      />
                    </p>
                    <div className="flex justify-end gap-3 mt-3">
                      <button
                        type="button"
                        onClick={() => setEditing(null)}
                        className="px-3 py-1 bg-gray-300 rounded"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1 bg-green-500 text-white rounded"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                ) : (
                  // Normal view
                  <div className="flex justify-between items-start gap-4">
                    {/* Left: text (shrinkable) */}
                    <div className="flex-1 min-w-0">
                      <p className="py-1 break-words whitespace-normal">
                        <span className="font-bold">Website: </span>
                        {p.website}
                      </p>
                      <p className="py-1 break-words whitespace-normal">
                        <span className="font-bold">Username: </span>
                        {p.username}
                      </p>
                      <p className="py-1 break-all whitespace-normal">
                        <span className="font-bold">Password: </span>
                        {p.password}
                      </p>
                    </div>

                    {/* Right: action buttons (never shrink) */}
                    <div className="flex flex-col items-center ml-4 flex-shrink-0">
                      <MdModeEditOutline
                        size={28}
                        className="cursor-pointer mb-2"
                        onClick={() => handleEditClick(p)}
                      />
                      <AiFillDelete
                        size={28}
                        className="cursor-pointer"
                        onClick={() => handleDelete(p._id)}
                      />
                    </div>
                  </div>
                )}
              </article>
            ))
          ) : (
            <p className="text-center">No password saved</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Password;
