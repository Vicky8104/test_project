// import { useEffect, useState } from "react";
import "./LandingPage.css";
export default function LandingPage() {

  // const postCards = [
  //   { title: "प्राथमिक विद्यालय अध्यापक भर्ती परीक्षा 2025", sub: "लेवल-1 संस्कृत", adv: "कुल पद - 187" },
  //   { title: "प्राथमिक विद्यालय अध्यापक भर्ती परीक्षा 2025", sub: "लेवल-1 सामान्य", adv: "कुल पद - 449" },
  //   { title: "उच्च प्राथमिक विद्यालय अध्यापक भर्ती परीक्षा 2025", sub: "लेवल-2 संस्कृत", adv: "कुल पद - 389" },
  //   { title: "उच्च प्राथमिक विद्यालय अध्यापक भर्ती परीक्षा 2025", sub: "लेवल-2 अंग्रेजी", adv: "कुल पद - 221" },
  //   { title: "उच्च प्राथमिक विद्यालय अध्यापक भर्ती परीक्षा 2025", sub: "लेवल-2 हिन्दी", adv: "कुल पद - 174" },
  //   { title: "उच्च प्राथमिक विद्यालय अध्यापक भर्ती परीक्षा 2025", sub: "लेवल-2 गणित-विज्ञान", adv: "कुल पद - 1043" },
  //   { title: "उच्च प्राथमिक विद्यालय अध्यापक भर्ती परीक्षा 2025", sub: "लेवल-2 सामजिक विज्ञान", adv: "कुल पद - 296" }
  // ]
  // const [index, setIndex] = useState(0);
  // const extendedCards = [...postCards, ...postCards];
  // const [isTransition, setIsTransition] = useState(true);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     // setIndex((prev) =>
  //     //   prev === postCards.length - 1 ? 0 : prev + 1);
  //     setIndex((prev) => prev + 1);
  //   }, 2000);
  //   return () => clearInterval(interval);
  // }, []);

  // useEffect(() => {
  //   if (index >= postCards.length) {

  //     setTimeout(() => {
  //       setIsTransition(false); // transition OFF
  //       setIndex(0);            // jump silently
  //     }, 600); // CSS transition time

  //     setTimeout(() => {
  //       setIsTransition(true);  // transition ON again
  //     }, 650);

  //   }
  // }, [index, postCards.length]);






  return (
    <>
      <div className="all-main" style={{ textAlign: "center" }}>

       <h1>अध्यापक लेवल प्रथम/द्वितीय (विभिन्न विषय) अधिशेष कार्मिकों हेतु पदस्थापन काउंसलिग फाॅर्म</h1>

        {/* <div className="all-main-content" >
          <h2>प्राथमिक/उच्च प्राथमिक-विद्यालय-अध्यापक-सीधी भर्ती-2025 अन्तर्गते विज्ञापितपदानां विवरणम्</h2>

          <div className="all-main-container" >
            <div
              className="scroll-track"
              style={{
                transform: `translateX(-${index * 350}px)`,
                transition: isTransition ? "transform 0.6s ease-in-out" : "none"
              }}
            >

              {extendedCards.map((item, i) => (
                <div className="post-detail-card" key={i}>
                  <h3>{item.title} </h3>
                  <h4>{item.sub}</h4>
                  <h4>{item.adv}</h4>
                </div>
              ))}
            </div>
          </div>
        </div> */}
        <div className="instruction-container">
          <h2> Instructions for Counselling Form</h2>
            <div className="first">
              <ol className="inst-list">
                <li>Login करने के लिए अभ्यर्थी को Login बटन पर Click करना होगा। </li>
                <li>फिर अपनी Employee Id एवं Password से लाॅगिन करना होगा।</li>
                <li>अभ्यर्थी का लाॅगिन पासवर्ड अभ्यर्थी के नाम के प्रथम चार अल्फाबेट(केपिटल लेटर्स) तथा # का चिह्न, जन्म वर्ष एवं आधार कार्ड के अंतिम चार अंक होगा।</li>
                <li>उदाहरण के लिए अभ्यर्थी का नाम OM PRAKASH, जन्मतिथि 01.01.1996 है एवं आधार कार्ड नम्बर 123456789012 है तो अभ्यर्थी का पासवर्ड OMPR#19969012 होगा।</li>
                <li>From Login होने पर Personal detail Form Open होगा जिसमें अभ्यर्थी के व्यक्तिगत विवरण जैसे मेरिट नम्बर, नाम, पिता का नाम, मोबाईल नम्बर व ईमेल का विवरण भरा हुआ मिलेगा। यदि अपेक्षित हो तो इसमें अभ्यर्थी केवल वैवाहिक स्थिति, गृह जिला व अन्य विवरण में परिवर्तन कर सकेगा।</li>
                <li>इसके पश्चात पदस्थापन हेतु इच्छित विद्यालयों को Available Schools से अपनी प्राथमिकता के अनुसार चयन कर Save & Next करने पर चयनित विद्यालयों का Preview प्रदर्षित होगा। यदि यह सही है तो Final Submit करें।  Final Submit करने पर पी डी एफ तैयार होगी जिसे डाउनलोड करें।</li>      
                <li>भरे गये हस्ताक्षरित प्रपत्र पीडीएफ को विभागीय <strong className="mailid"> estt4.sans@gmail.com </strong> पर भेजें।</li>
                <li>एक कार्मिक एक बार ही प्रपत्र Submit कर सकता है अतः सावधानीपूर्वक जांच कर प्रपत्र भरे।</li>
                <li>यदि कार्मिक तय समय सीमा में काउंसलिंग विकल्प चयन नहीं कर पाता है तो ऐसी स्थिति में कार्मिक के पदस्थापन स्थान का निर्धारण विभाग द्वारा  किया जायेगा।</li>
              </ol>
              <p>नोट-  1. पति-पत्नी प्रकरण वाले कार्मिकों को अपनी पत्नी अथवा पति के कार्यरत जिले के विद्यालयों को  प्राथमिकता प्रदान कर प्रथम वरीयता से चयन करना होगा। यदि अन्य के विद्यालयों को प्राथमिकता दी जाती है तो ऐसे पति-पत्नी प्रकरण का लाभ देय नहीं होगा। साथ ही जिले में रिक्त होने पर ही पति-पत्नी प्रकरण का लाभ देय होगा।</p>
	<p>2. समस्त कार्मिकों  निर्देशित किया जाता है कि ऑनलाईन काउंसलिंग में कम से कम 01 विद्यालय का चयन किया जाना अनिवार्य है। कार्मिक 01 से अधिक कितने भी विद्यालयों का चयन कर सकता है। </p>
            </div>
        </div>
      </div>
    </>
  );
}
