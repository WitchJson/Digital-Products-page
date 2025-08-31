import IsSubscribed from './IsSubscribed';
function CardList({
  title,
  timer,
  endCourse,
  liked,
  image,
  views,
  isSubscribed,
  discount,
}) {
  return (
   
    <div className="cards-container">
      
      <div className="card">
        <img src={image} alt={`عکس ${title}`} />
        <span className="likes">
          <svg
            className="heart-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="white"
            stroke="#ff4d6d"
            strokeWidth="2"
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
            2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 
            14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 
            11.54L12 21.35z"
            />
          </svg>
          {liked}
        </span>
        <div className="stat-box">
          <span className="number">{views}</span>
          <svg
            className="user-icon"
            xmlns="http://www.w3.org/2000/svg"
            height="20"
            width="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2c2c5b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-3-3.87M4 21v-2a4 4 0 0 1 3-3.87M16 3.13a4 4 0 0 1 0 7.75M8 3.13a4 4 0 0 0 0 7.75M16 16a4 4 0 0 0-8 0" />
          </svg>
        </div>
        <h2>{title}</h2>
        <div className="data-obj">
          <div className="record-status">
            <div className="time">
              <svg
                className="clock-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#2c2c5b"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0z"
                />
              </svg>
              <p className="time-text">{timer}</p>
            </div>

            <div className="status">
              <svg
                className="mic-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#00c98d"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 1a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V4a3 3 0 0 1 3-3zm6 10a6 6 0 0 1-12 0m12 
                0v1a6 6 0 0 1-12 0v-1m6 6v4m0 0H9m3 0h3"
                />
              </svg>
              <span className="status-text">
                {endCourse == true ? 'تکمیل ضبط' : 'در حال ضبط'}
              </span>
            </div>
          </div>
        </div>
        <div className="cent">
          <h3>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              stroke="#3163f3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
            مشاهده اطلاعات انیمه
          </h3>
        </div>
        <hr className="custom-line" />
        <IsSubscribed isSubscribed={isSubscribed} discount={discount} />
      </div>
    </div>
    
  );
}

export default CardList;
