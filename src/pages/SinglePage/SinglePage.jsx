import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import SinglePlant from "../../components/SinglePlant/SinglePlant";
import Description from "../../components/Description/Description";
import Related from "../../components/Related/Related";
import { API } from "../../utils/config";


const SinglePage = () => {
  const { id } = useParams();

  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setError("Mahsulot ID topilmadi");
      setLoading(false);
      return;
    }

    setLoading(true);
    API
      .get(`flowers/${id}`)
      .then((res) => {
        setPlant(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Mahsulotni olishda xatolik yuz berdi");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!plant) return <p>Mahsulot topilmadi</p>;

  return (
    <div>
        <Header />
      <SinglePlant plant={plant} />
      <Description description={plant.description} />
      <Related currentId={plant._id} />
      <Footer/>
    </div>
  );
};

export default SinglePage;
