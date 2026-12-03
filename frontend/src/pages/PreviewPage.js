// import { useLocation, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import Loader from "../components/Loader";
// import API from "../api/axios";
// import "./PreviewPage.css";

// export default function PreviewPage() {
//     const location = useLocation();
//     const navigate = useNavigate();
//     const [loading, setLoading] = useState(false);

//     // ✅ SAFE STATE CHECK
//     if (!location.state) {
//         alert("Session expired. Please start again.");
//         navigate("/candidate");
//         return null;
//     }

//     const { selectionId, choices, schools, selectionData, candidate } =
//         location.state;

//     // ✅ SAFETY FIX
//     const safeChoices = Array.isArray(choices) ? choices : [];
//     const safeSchools = Array.isArray(schools) ? schools : [];

//     // ✅ FINAL SUBMIT FUNCTION
//     const handleFinalSubmit = async () => {
//         try {
//             // console.log("CLICKED FINAL SUBMIT");
//             // console.log("selectionId before API:", selectionId);

//             if (loading) return;

//             if (!selectionId) {
//                 alert("Selection ID missing");
//                 return;
//             }

//             // if (safeChoices.length !== safeSchools.length) {
//             //     alert("Please select all schools before final submit");
//             //     return;
//             // }

//             setLoading(true);

//             // ✅ Convert IDs → School Names
//             // const selectedSchoolNames = safeChoices.map((id) => {
//             //     const school = safeSchools.find((s) => s._id === id);
//             //     return school?.schoolName || "Unknown";
//             // });

//             const schoolMap = new Map(
//                 safeSchools.map((school)=>[
//                     String(school._id),
//                     school.schoolName || school.name || "Unknown"
//                 ])
//             );

//             const selectedSchoolNames = safeChoices.map((id)=>
//                 schoolMap.get(String(id)) || "Unknow"
//             );
  

//             const res = await API.post("/final-submit", {
//                 selectionId,
//                 candidate,
//                 selectionData,
//                 schools,
//                 choices: selectedSchoolNames
//             });

//             // console.log("API RESPONSE:", res.data);

//             alert("Final Submitted Successfully");

//             // ✅ NAVIGATE TO DOWNLOAD PAGE
//             navigate("/download", {
//                 state: {
//                     pdfUrl: res?.data?.pdfUrl || "",
//                     submitted: true,
//                     isClosed: false,
//                     selectionData
//                 }
//             });

//         } catch (err) {
//             // console.log("ERROR:", err);
//             alert(err.response?.data?.message || "Submission Failed");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="preview-personal-data">

//             {/* ✅ LOADER */}
//             {loading && (
//                 <div className="overlay-loader">
//                     <Loader />
//                 </div>
//             )}

//             <div className="form-container">
//                 <h2>Preview Page</h2>

//                 {/* BASIC INFO */}
//                 <div className="preview-form-grid">
//                     <div className="form-group">
//                         <label>Post :</label>
//                         <input value={selectionData?.post || ""} readOnly />
//                     </div>
//                     <div className="form-group">
//                         <label>Area :</label>
//                         <input value={selectionData?.area || ""} readOnly />
//                     </div>
//                     <div className="form-group">
//                         <label>Subject :</label>
//                         <input value={selectionData?.subject || ""} readOnly />
//                     </div>
//                 </div>

//                 {/* PERSONAL DETAILS */}
//                 <div className="preview-personal-detail">
//                     <h2>Personal Details</h2>

//                     <div className="form-grid">
                        
//                          <div className="form-group">
//                             <label>Employee Id :</label>
//                             <input value={candidate?.employeeId || ""} readOnly />
//                         </div>


//                         <div className="form-group">
//                             <label>Merit No :</label>
//                             <input value={selectionData?.meritNo || ""} readOnly />
//                         </div>

//                         <div className="form-group">
//                             <label>Name :</label>
//                             <input value={candidate?.name || ""} readOnly />
//                         </div>

//                         <div className="form-group">
//                             <label>Father Name :</label>
//                             <input value={candidate?.fatherName || ""} readOnly />
//                         </div>

//                         <div className="form-group">
//                             <label>DOB :</label>
//                             <input value={candidate?.dob || ""} readOnly />
//                         </div>

//                         <div className="form-group">
//                             <label>Gender :</label>
//                             <input value={candidate?.gender || ""} readOnly />
//                         </div>

//                         <div className="form-group">
//                             <label>Marital Status :</label>
//                             <input value={candidate?.maritalStatus || ""} readOnly />
//                         </div>

//                         <div className="form-group">
//                             <label>Home District :</label>
//                             <input value={candidate?.homeDistrict || ""} readOnly />
//                         </div>

//                         <div className="form-group">
//                             <label>Category :</label>
//                             <input value={candidate?.category || ""} readOnly />
//                         </div>

//                         {/* <div className="form-group">
//                             <label>Selection Category :</label>
//                             <input value={selectionData?.selCategory || ""} readOnly />
//                         </div> */}

//                         <div className="form-group">
//                             <label>Special Category :</label>
//                             <input value={selectionData?.splCategory || ""} readOnly />
//                         </div>

                       

//                         <div className="form-group">
//                             <label>Mobile :</label>
//                             <input value={candidate?.mobile || ""} readOnly />
//                         </div>

                        
//                     </div>
//                     <div className="form-grid1">
//                         <div className="form-group">
//                             <label>Present School :</label>
//                             <input value={selectionData?.rollNo || ""} readOnly />
//                         </div>

//                         <div className="form-group">
//                             <label>If Other :</label>
//                             <input value={candidate?.ifOther || ""} readOnly />
//                         </div>
//                     </div>
//                 </div>

//                 {/* SCHOOL LIST */}
//                 <div className="preview-school-detail">
//                     <h2>Selected Schools</h2>

//                     <div className="preview-school-grid">
//                         {safeChoices.map((id, index) => {
//                             const school = safeSchools.find(s => s._id === id);

//                             return (
//                                 <div className="form-group" key={index}>
//                                     <label>Choice {index + 1}:</label>
//                                     <input value={school?.schoolName || ""} readOnly />
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 </div>

//                 {/* BUTTONS */}
//                 <div className="button-grid">
//                     <button onClick={() => navigate(-2)}>
//                         Edit
//                     </button>

//                     <button
//                         onClick={handleFinalSubmit}
//                         disabled={loading}
//                     >
//                         {loading ? "Submitting..." : "Final Submit"}
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// }


import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Loader from "../components/Loader";
import API from "../api/axios";
import "./PreviewPage.css";

export default function PreviewPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    if (!location.state) {
        alert("Session expired. Please start again.");
        navigate("/candidate");
        return null;
    }

    const {
        selectionId,
        choices,
        schools,
        selectionData,
        candidate
    } = location.state;

    const safeChoices = Array.isArray(choices) ? choices : [];
    const safeSchools = Array.isArray(schools) ? schools : [];

    // Selected school IDs ko normalize karna
    const getSchoolId = (choice) => {
        if (typeof choice === "object" && choice !== null) {
            return String(choice._id || choice.id || choice.schoolId || "");
        }
        return String(choice);
    };

    // Sirf selected schools filter karna
    const selectedSchools = safeChoices
        .map((choice) => {
            const id = getSchoolId(choice);

            return safeSchools.find(
                (school) => String(school._id) === id
            );
        })
        .filter(Boolean);

    // FINAL SUBMIT
    const handleFinalSubmit = async () => {
        try {
            if (loading) return;

            if (!selectionId) {
                alert("Selection ID missing");
                return;
            }

            if (selectedSchools.length === 0) {
                alert("Please select at least one school");
                return;
            }

            if (selectedSchools.length !== safeChoices.length) {
                alert("Some selected schools could not be found. Please go back and select again.");
                return;
            }

            setLoading(true);

            // Actual MongoDB IDs bhejni hain
            const selectedSchoolIds = selectedSchools.map(
                (school) => String(school._id)
            );

            console.log("Selected School IDs:", selectedSchoolIds);
            console.log("Selected Schools:", selectedSchools);

            const res = await API.post("/final-submit", {
                selectionId,
                candidate,
                selectionData,
                choices: selectedSchoolIds
            });

            alert("Final Submitted Successfully");

            navigate("/download", {
                state: {
                    pdfUrl: res?.data?.pdfUrl || "",
                    submitted: true,
                    isClosed: false,
                    selectionData
                }
            });

        } catch (err) {
            console.error("FINAL SUBMIT ERROR:", err.response?.data || err);

            alert(
                err.response?.data?.message || "Submission Failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="preview-personal-data">

            {loading && (
                <div className="overlay-loader">
                    <Loader />
                </div>
            )}

            <div className="form-container">

                <h2>Preview Page</h2>

                {/* BASIC INFO */}
                <div className="preview-form-grid">

                    <div className="form-group">
                        <label>Post :</label>
                        <input value={selectionData?.post || ""} readOnly />
                    </div>

                    <div className="form-group">
                        <label>Area :</label>
                        <input value={selectionData?.area || ""} readOnly />
                    </div>

                    <div className="form-group">
                        <label>Subject :</label>
                        <input value={selectionData?.subject || ""} readOnly />
                    </div>

                </div>


                {/* PERSONAL DETAILS */}
                <div className="preview-personal-detail">

                    <h2>Personal Details</h2>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Employee Id :</label>
                            <input value={candidate?.employeeId || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Merit No :</label>
                            <input value={selectionData?.meritNo || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Name :</label>
                            <input value={candidate?.name || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Father Name :</label>
                            <input value={candidate?.fatherName || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>DOB :</label>
                            <input value={candidate?.dob || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Gender :</label>
                            <input value={candidate?.gender || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Marital Status :</label>
                            <input value={candidate?.maritalStatus || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Home District :</label>
                            <input value={candidate?.homeDistrict || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Category :</label>
                            <input value={candidate?.category || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Special Category :</label>
                            <input value={selectionData?.splCategory || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>Mobile :</label>
                            <input value={candidate?.mobile || ""} readOnly />
                        </div>

                    </div>

                    <div className="form-grid1">

                        <div className="form-group">
                            <label>Present School :</label>
                            <input value={selectionData?.rollNo || ""} readOnly />
                        </div>

                        <div className="form-group">
                            <label>If Other :</label>
                            <input value={candidate?.ifOther || ""} readOnly />
                        </div>

                    </div>

                </div>


                {/* ONLY SELECTED SCHOOLS */}
                <div className="preview-school-detail">

                    <h2>Selected Schools ({selectedSchools.length})</h2>

                    <div className="preview-school-grid">

                        {selectedSchools.map((school, index) => (

                            <div className="form-group" key={school._id}>
                                <label>Choice {index + 1}:</label>

                                <input
                                    value={
                                        school.schoolName ||
                                        school.name ||
                                        "Unknown"
                                    }
                                    readOnly
                                />
                            </div>

                        ))}

                    </div>

                </div>


                {/* BUTTONS */}
                <div className="button-grid">

                    <button
                        onClick={() => navigate(-2)}
                        disabled={loading}
                    >
                        Edit
                    </button>

                    <button
                        onClick={handleFinalSubmit}
                        disabled={loading}
                    >
                        {loading ? "Submitting..." : "Final Submit"}
                    </button>

                </div>

            </div>

        </div>
    );
}




