export function sendOtp(number, user, sendOTP1) {
  let otp = Math.floor(1000 + Math.random() * 9000);
  sendOTP1.textContent = "Sending";

  $.ajax({
    url: `https://prpsms.co.in/API/SendMsg.aspx?uname=20230345&pass=DNglxC9h&send=RDNUTR&dest=${number}&msg=Hi ${user},%0AYour One time OTP ${otp} to authenticate your interest in QUA NUTRITION. Our team is looking forward to connect with you. %0AThanks, %0AQUA NUTRITION`,
    type: "GET",
    dataType: "jsonp",
    CORS: true,
    contentType: "application/json",
    secure: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
    beforeSend: function (xhr) {
      xhr.setRequestHeader("Authorization", "Basic " + btoa(""));
    },
    success: function (data) {
      alert("OTP sent");
      sendOTP1.textContent = "Resend";
    },
    error: function (xhr, status, error) {
      console.error(error);
      sendOTP1.textContent = "Resend";
    },
    complete: function (xhr, status) {
      alert("OTP sent to your number");
      sendOTP1.textContent = "Resend";
      window.localStorage.setItem("OTP", otp);
    },
  });
}

export function sendOtpOnWhatsapp(number, countryCode, sendOTP1) {
  let otp = Math.floor(1000 + Math.random() * 9000);
  sendOTP1.textContent = "Sending";
  $.ajax({
    url: "https://graph.facebook.com/v22.0/605347029319765/messages",
    type: "POST",
    contentType: "application/json",
    data: JSON.stringify({
      messaging_product: "whatsapp",
      to: `${countryCode}${number}`, // Replace with actual number
      type: "template",
      template: {
        name: "quanutritioauthentication",
        language: {
          code: "en_US",
        },
        components: [
          {
            type: "body",
            parameters: [
              {
                type: "text",
                text: `${otp}`,
              },
            ],
          },
          {
            type: "button",
            sub_type: "url",
            index: "0",
            parameters: [
              {
                type: "text",
                text: `${otp}`,
              },
            ],
          },
        ],
      },
    }),
    headers: {
      Authorization:
        "Bearer EAAQFo74t6UQBPE2AmSYelksAZA5iRZASPAWjqGWewB5nWI9S02Oz4sDr4TPj7JFAeOO8BKlZC2E1QkcVbA40Ta6mDI7BZAHuov8vjW1MInYCjVHLxuDpJUjgHTY1mloX3ZAVdLWS90SktCKgMPcr09AfsusZBBNxaeH02aSBodauJ35HZCVZBxbfi5lZCC9ZAQlQZDZD",
    },
    success: function (data) {
      alert("Message sent!");
      $("#sendOTP1").text("Resend");
    },
    error: function (xhr, status, error) {
      console.error("Error:", error);
      $("#sendOTP1").text("Resend");
    },
    complete: function () {
      $("#sendOTP1").text("Resend");
      window.localStorage.setItem("OTP", `${otp}`); // Replace with actual OTP if any
    },
  });
}

export function getCurrentDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${day}-${month}-${year}`; // Format: YYYY-MM-DD
}
