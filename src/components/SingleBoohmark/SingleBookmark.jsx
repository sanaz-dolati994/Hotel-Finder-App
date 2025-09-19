import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBookmark } from "../Context/BookmarkListContext";
import Loader from "../Loader/Loader";
import ReactCountryFlag from "react-country-flag";

function SingleBookmark() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBookmark, isLoading, currentBookmark } = useBookmark();
  useEffect(() => {
    getBookmark(id);
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };
  if (isLoading || !currentBookmark) return <Loader />;
  return (
    <div>
      <button onClick={handleBack} className="btn btn--back">
        {" "}
        &larr;back
      </button>
      <h2>{currentBookmark.cityName}</h2>
      <div className={`bookmarkItem `}>
        <ReactCountryFlag svg countryCode={currentBookmark.countryCode} />
        &nbsp; <strong>{currentBookmark.cityName}</strong> &nbsp;{" "}
        <strong>{currentBookmark.country}</strong>
      </div>
    </div>
  );
}

export default SingleBookmark;
