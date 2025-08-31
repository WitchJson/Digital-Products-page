function IsSubscribed({ isSubscribed, discount }) {
  if (isSubscribed) {
    return (
      <h3 className="cuntiooo">شما دانشجوی این دوره هستید. ادامه یادگیری؟</h3>
    );
  } else {
    if (discount) {
      return (
        <div className="all-price">
          <div className="prices">
            <h4 className="marg">2400</h4>
            <div className="discount">100%</div>
            <p className="marg">
              4500
              <svg
                width="30"
                height="25"
                viewBox="0 0 100 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <text
                  x="50%"
                  y="50%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontFamily="Tahoma, Arial, sans-serif"
                  fontSize="40"
                  fill="#4A90E2"
                  fontWeight="600"
                >
                  تومان
                </text>
              </svg>
            </p>
          </div>
          <button className="btn-prices">خرید زیرنویس</button>
        </div>
      );
    } else {
      return (
        <div className="all-price">
          <div className="prices-no-dis prices">
            <svg
              width="30"
              height="25"
              viewBox="0 0 100 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <text
                x="50%"
                y="50%"
                dominantBaseline="middle"
                textAnchor="middle"
                fontFamily="Tahoma, Arial, sans-serif"
                fontSize="40"
                fill="#4A90E2"
                fontWeight="600"
              >
                تومان
              </text>
            </svg>
            <h4 className="marg-no-discount">2400</h4>
          </div>
          <button className="btn-prices">خرید زیرنویس</button>
        </div>
      );
    }
  }
}

export default IsSubscribed;
