import { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { MenuItem, FormControl, InputLabel, Select, Checkbox, ListItemText } from "@mui/material";
import { postApplication } from "../slices/applicationSlice";



export default function addForm() {
    const formRef = useRef();
    const [info,setInfo] = useState({});
    const dispatch = useDispatch();
    const [skills, setSkills] = useState([]);
    const [open, setOpen] = useState(false);
    const allSkills = ["C", "C++", "Java", "React.js", "Node.js", "SQL", "NoSQL", "HTML,CSS and JavaScript","iOS(Swift,Objective C)", "Android(Kotlin,Android SDK)", "Python", "Others"];

    const add = (value,field) => {
         setInfo((pre) => (
            {...pre,[field]:value}
         ))
    };

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const handleChange = (event) => {
    const { value } = event.target;
    console.log(value);
    const newSkills = typeof value === "string" ? value.split(" ") : value;
    setSkills(newSkills);
    add(newSkills,"skill_set");
  };

    const handleFile = (e) => {
        const file = e.target.files[0];
        add(file,"MyFile");
    }

    const handleSubmit = (e)=> {
        const formData = new FormData();
            Object.keys(info).forEach((key) => {
                formData.append(key, info[key]);
            });
        dispatch(postApplication(formData));
        alert("Your Application uploaded successfully!");
        setSkills([]);
        handleClose();
        formRef.current.reset();
    }


    return(
        <div className="flex justify-center pt-14">
        <form ref={formRef} className="pt-14">
            <h2 className="pb-10 font-bold text-3xl">Application Form</h2> <br/> 
            <label>Name</label><br/>
            <input className="p-1 w-4/5 mt-2 mb-8 shadow-2xl border-2 border-gray-400 rounded-xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"name")}/><br/>
            <label>Mobile</label><br/>
            <input className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-blue-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"mobile_number")}/><br/>
            <label>Email</label><br/>
            <input className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="email" onChange={(e)=> add(e.target.value,"email")}/><br/>
            <label>Gender</label><br/>
            <select className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"gender")}>
                <option value="-None-">-None-</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
            </select><br/>
            <label>Native District</label><br/>
            <select className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"district")}>
                <option value="-None-">-None-</option>
                <option value="ariyalur">Ariyalur</option>
                <option value="chengalpattu">Chengalpattu</option>
                <option value="chennai">Chennai</option>
                <option value="coimbatore">Coimbatore</option>
                <option value="cuddalore">Cuddalore</option>
                <option value="dharmapuri">Dharmapuri</option>
                <option value="dindigul">Dindigul</option>
                <option value="erode">Erode</option>
                <option value="kallakurichi">Kallakurichi</option>
                <option value="kancheepuram">Kancheepuram</option>
                <option value="kanniyakumari">Kanniyakumari</option>
                <option value="karur">Karur</option>
                <option value="krishnagiri">Krishnagiri</option>
                <option value="madurai">Madurai</option>
                <option value="mayiladuthurai">Mayiladuthurai</option>
                <option value="nagapattinam">Nagapattinam</option>
                <option value="namakkal">Namakkal</option>
                <option value="nilgiris">Nilgiris</option>
                <option value="perambalur">Perambalur</option>
                <option value="pudukkottai">Pudukkottai</option>
                <option value="ramanathapuram">Ramanathapuram</option>
                <option value="ranipet">Ranipet</option>
                <option value="Salem">Salem</option>
                <option value="sivaganga">Sivaganga</option>
                <option value="tenkasi">Tenkasi</option>
                <option value="thanjavur">Thanjavur</option>
                <option value="theni">Theni</option>
                <option value="thoothukudi">Thoothukudi (Tuticorin)</option>
                <option value="tiruchirappalli">Tiruchirappalli (Trichy)</option>
                <option value="tirunelveli">Tirunelveli</option>
                <option value="tiruppur">Tiruppur</option>
                <option value="tirupathur">Tirupathur</option>
                <option value="tiruvallur">Tiruvallur</option>
                <option value="tiruvannamalai">Tiruvannamalai</option>
                <option value="tiruvarur">Tiruvarur</option>
                <option value="vellore">Vellore</option>
                <option value="viluppuram">Viluppuram</option>
                <option value="virudhunagar">Virudhunagar</option>
            </select><br/>
            <label>State</label><br/>
            <select className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"state")}>
                <option value="-None-">-None-</option>
                <option value="andhra-pradesh">Andhra Pradesh</option>
                <option value="arunachal-pradesh">Arunachal Pradesh</option>
                <option value="assam">Assam</option>
                <option value="bihar">Bihar</option>
                <option value="chhattisgarh">Chhattisgarh</option>
                <option value="goa">Goa</option>
                <option value="gujarat">Gujarat</option>
                <option value="haryana">Haryana</option>
                <option value="himachal-pradesh">Himachal Pradesh</option>
                <option value="jharkhand">Jharkhand</option>
                <option value="karnataka">Karnataka</option>
                <option value="kerala">Kerala</option>
                <option value="madhya-pradesh">Madhya Pradesh</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="manipur">Manipur</option>
                <option value="meghalaya">Meghalaya</option>
                <option value="mizoram">Mizoram</option>
                <option value="nagaland">Nagaland</option>
                <option value="odisha">Odisha</option>
                <option value="punjab">Punjab</option>
                <option value="rajasthan">Rajasthan</option>
                <option value="sikkim">Sikkim</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="telangana">Telangana</option>
                <option value="tripura">Tripura</option>
                <option value="uttar-pradesh">Uttar Pradesh</option>
                <option value="uttarakhand">Uttarakhand</option>
                <option value="west-bengal">West Bengal</option>
                <option value="andaman-nicobar-islands">Andaman and Nicobar Islands</option>
                <option value="chandigarh">Chandigarh</option>
                <option value="dadra-nagar-haveli-daman-diu">Dadra and Nagar Haveli and Daman and Diu</option>
                <option value="delhi">Delhi</option>
                <option value="jammu-kashmir">Jammu and Kashmir</option>
                <option value="ladakh">Ladakh</option>
                <option value="lakshadweep">Lakshadweep</option>
                <option value="puducherry">Puducherry</option>
            </select><br/>
            <label>Nationality</label><br/>
            <input className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"nationality")}/><br/>
            <label>Year of passing</label><br/>
            <input className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"year_of_passing")}/><br/>
            <label>Current Employer</label><br/>
            <input className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"current_employer")}/><br/>
            <label>Current Designation</label><br/>
            <input className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"current_designation")}/><br/>
            <label>Current CTC</label><br/>
            <select className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"current_ctc")}>
                <option value="-None">-None-</option>
                <option value="Not Applicable">Not Applicable</option>
                <option value="1-3 LPA">1-3 LPA</option>
                <option value="3-5 LPA">3-5 LPA</option>
                <option value="5-7 LPA">5-7 LPA</option>
                <option value="7-9 LPA">7-9 LPA</option>
                <option value="9-12 LPA">9-12 LPA</option>
                <option value="12+ LPA">12+ LPA</option>
                <option value="15+ LPA">15+ LPA</option>
            </select><br/>
            <label>Expected CTC</label><br/>
            <select className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"expected_ctc")}>
                <option value="-None">-None-</option>
                <option value="Not Applicable">Not Applicable</option>
                <option value="1-3 LPA">1-3 LPA</option>
                <option value="3-5 LPA">3-5 LPA</option>
                <option value="5-7 LPA">5-7 LPA</option>
                <option value="7-9 LPA">7-9 LPA</option>
                <option value="9-12 LPA">9-12 LPA</option>
                <option value="12+ LPA">12+ LPA</option>
                <option value="15+ LPA">15+ LPA</option>
            </select><br/>
            <label>Notice Period</label><br/>
            <select className="p-1 w-4/5 mt-2 mb-8 border-2 border-gray-400 rounded-xl shadow-2xl focus:outline-sky-500 hover:shadow-2xl" type="text" onChange={(e)=> add(e.target.value,"notice_period")}>
                <option value="-None">-None-</option>
                <option value="Not Applicable">Not Applicable</option>
                <option value="Immediate">Immediate</option>
                <option value="1 month">1 month</option>
                <option value="2 months">2 months</option>
                <option value="3 months">3 months</option>
            </select><br/>
            <label>Skill Set</label><br/>
            <div className="mt-2 mb-8">
            <FormControl className="w-4/5">
             {!open && <InputLabel>Select Skill Set</InputLabel>}
                    <Select
                        multiple
                        className="bg-white border-2 border-gray-400 rounded-xl"
                        value={skills}
                        onChange={handleChange}
                        onOpen={handleClose}
                        onClose={handleOpen}
                        renderValue={(selected) => selected.join(" ")}
                    >
                        {allSkills.map((name) => (
                        <MenuItem key={name} value={name}>
                            <Checkbox checked={skills.indexOf(name) > -1} />
                            <ListItemText primary={name} />
                        </MenuItem>
                        ))}

                    </Select>
             </FormControl> <br/>
             </div>
            <label className="mt-10" >Resume</label><br/>
            <input className="p-1 w-4/5 mt-2 mb-8" type="file" name="file" accept=".pdf,.jpg,.png" onChange={handleFile}/><br/>
            <input className="px-5 py-2 mt-12 mb-20 ms-20 bg-blue-600 font-bold transition delay-200 duration-250 border rounded-full shadow-2xl hover:bg-green-600 hover:-translate-y-1" type="button" value="Submit" onClick={handleSubmit}/>
        </form>
        </div>
    )
}
