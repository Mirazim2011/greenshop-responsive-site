import React, { useEffect, useState } from "react";
import Item from "../Item/Item";
import { API } from "../../utils/config";
import "./Related.css";

function Related({ currentId }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/flowers")
      .then((res) => {
        // Hozirgi mahsulotni chiqarib tashlaymiz
        const filtered = res.data.filter((item) => item._id !== currentId);
        setData(filtered);
      })
      .catch(() => {
        setData([]);
      });
  }, [currentId]);

  return (
    <div className="container">
      <h3 className="related-title">Related Products</h3>
      <div className="related-inner">
        {data.slice(0, 5).map((item) => (
          <Item
            key={item._id}
            id={item._id}
            name={item.name}
            image={item.image?.[0]}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Related;
