import React, { useEffect, useState } from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";

const Home = () => {
  const [item, setItem] = useState([]);
  const [edit, setEdit] = useState(null);
  const [user, setUser] = useState("");

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("todo")) || [];
    if (list) {
      setItem(list);
    }
  }, []);

  const handleSumbit = () => {
    if (edit === null) {
      const ite = {
        id: Date.now(),
        name: user,
        checked: false,
      };

      const data = [...item, ite];
      setItem(data);
      localStorage.setItem("todo", JSON.stringify(data));
      setUser("");
    } else {
      const updateItems = item.map((r, i) =>
        i === edit ? { ...r, name: user } : r
      );
      localStorage.setItem("todo", JSON.stringify(updateItems));
      setItem(updateItems);
    }
  };

  const handelDelete = (id) => {
    const removeitem = item.filter((_, i) => i !== id);
    localStorage.setItem("todo", JSON.stringify(removeitem));
    setItem(removeitem);
  };

  const handleChange = (id) => {
    const updateItem = item.map((e, i) =>
      i === id ? { ...e, checked: !e.checked } : e
    );

    localStorage.setItem("todo", JSON.stringify(updateItem));
    setItem(updateItem);
  };

  const handelSet = (id) => {
    setUser(item[id].name);
    setEdit(id);
  };

  return (
    <div>
      <div className=" bg-linear-300  rounded-lg shadow-blue-300 h-50 w-100 flex gap-5 flex-col shadow-2xl mx-auto mt-10 ">
        <h1 className="text-center mt-5 font-bold text-5xl font-mono text-black/40">
          Tudo List
        </h1>

        <input
          value={user}
          onChange={(e) => setUser(e.target.value)}
          type="text"
          className=" rounded h-10 bg-blue-100 mx-auto w-70
        "
        />
        <button
          onClick={handleSumbit}
          className="bg-blue-500 w-30 mx-auto rounded py-1 text-white"
        >
          {edit === null ? "Sumbit" : "Update"}
        </button>
      </div>

      <div className="bg-linear-300  rounded-lg shadow-blue-300 min-h-50 w-100 flex gap-5 flex-col shadow-2xl mx-auto mt-10 ">
        {item.map((e, i) => {
          return (
            <div key={i}>
              <div className="flex justify-between py-2 px-10">
                <input
                  type="checkbox"
                  onChange={() => handleChange(i)}
                  checked={e.checked}
                  className="size-5"
                />
                <p className={`${e.checked ? "line-through" : ""} w-10`}>
                  {e.name}
                </p>
                <span>
                  <FaRegEdit
                    onClick={() => handelSet(i)}
                    className="size-5 text-[#5c6d5c] "
                  />
                </span>
                <span onClick={() => handelDelete(i)}>
                  <RiDeleteBinLine className="size-6 text-red-600" />
                </span>
              </div>
              <hr className="h-2 w-80 mx-auto opacity-20" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
