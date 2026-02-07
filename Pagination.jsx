import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./store/apiSlicer";
import { addItem } from "./store/cart";

const Pagination = () => {
  //   const dispatch = useDispatch();
  //   const { products, loading, error } = useSelector((state) => state.product);

  //   useEffect(() => {
  //       dispatch(fetchProducts());
  //   }, [dispatch]);

  //   if(loading)return <p>loading ....!</p>
  //   if(error)return <p>Error:{error} ....!</p>

  //  const handleClick = (product) => {
  //    dispatch(addItem(product));
  //  };

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((data) => data.json())
      .then((res) => setProducts(res));
  }, []);

  const handleClick = (product) => {
    const item = JSON.parse(localStorage.getItem("lord")) || [];

    const isExist = item.find((r) => r.id === product.id);

    if (!isExist) {
      const data = [...item, product];
      localStorage.setItem("lord", JSON.stringify(data));
    } else {
      alert("Already Added The Item");
    }
  };

  const [show, setShow] = useState(false);

  const filterProducts = show ? products : products.slice(0, 5);

  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 5;
  const totalpage = products.length / rowsPerPage;
  const lastIndex = currentPage * rowsPerPage;
  const firstIndex = lastIndex - rowsPerPage;
  const tableUser = products.slice(firstIndex, lastIndex);

  return (
    <div className="min-h-[90vh] p-5 rounded-lg w-[90vw]  gap-2 grid grid-cols-5 shadow-2xl shadow-purple-400">
      {tableUser.map((e) => {
        return (
          <div
            className="bg-gray-100 flex justify-center items-center flex-col"
            key={e.id}
          >
            <h1 className="line-clamp-1">{e.title}</h1>
            <div className="overflow-hidden">
              <img
                className="size-30 hover:scale-110 transition-colors"
                src={e.image}
                alt=""
              />
            </div>
            <button
              onClick={() => handleClick(e)}
              className="bg-purple-600 text-white py-1 px-4 rounded
            hover:bg-purple-700 transition-colors"
            >
              ADD
            </button>
          </div>
        );
      })}

      <div>
        <button
          onClick={() => {
            if (currentPage > 1) {
              setCurrentPage(currentPage - 1);
            }
          }}
          className=" bg-purple-600 h-10  w-50"
        >
          prev
        </button>
        <button
          onClick={() => {
            if (currentPage < totalpage) {
              setCurrentPage(currentPage + 1);
            }
          }}
          className=" bg-purple-600 h-10  w-50"
        >
          next
        </button>

        <button
          onClick={() => setShow(!show)}
          className=" bg-red-400 h-10  w-50"
        >
          {show ? "show less" : "show more"}
        </button>
      </div>
    </div>
  );
};

export default Pagination;
