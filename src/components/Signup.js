import "bootstrap/dist/css/bootstrap.css"; //for styling UI
import {Link} from "react-router-dom";//used for linking
import axios from "axios";//used for api access
import { useState } from "react"; //used for state management


const Signup = () => {
    //initialise our hooks
    const [username, setUsername] = useState("");
    const [email,  setEmail ] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    //hooks to help indicate state of our sign up process
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");


    //function to help submit the form
    const submit = async(e) => {
        e.preventDefault()//prevents the default javascrpt actions

        setLoading("Please wait as we try to upload your data...");

        try{
            //add the data in the hooks in a variables
            const data = new FormData();
            data.append("username", username);
            data.append("email" , email);
            data.append("password", password );
            data.append("phone", phone);

            //post data to the api
            const response = await axios.post("http://omburapatricia.alwaysdata.net/api/signup", data);

            //update the state to loading
            setLoading("");

            //Set the success hook to show a message 
            setSuccess("Data upload was successful")
            setSuccess(response.data.message);
            // alert(response.data.message)

            //clear the form input fields after submission
            setUsername('');
            setEmail("");
            setPassword("");
            setPhone("");

        }catch (error){
            setLoading("");
            setError(error.message);
        }
    };
    return(
        <div className="justify-content-center">
            <br/> <br/>  
            <div className="row justify-content-center mt-4">
                <div className="col-md-6 card shadow p-4">
                    <h2 className="text-secondary"> Sign up</h2>
                    {/* form  */}
                    
                    <form onSubmit = {submit}>
                        {loading}
                        {success}
                        {error}

                        <input
                        type="text"
                        className="form-control"
                        placeholder="Enter username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required/>

                        <br/>
                        <input
                        type="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required/>

                        <br/>
                        <input
                        type="password"
                        className="form-control"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required/>

                        <br/>

                        <input
                        type="text"
                        className="form-control"
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required/>

                        <br/>

                        <button type="submit" className="btn btn-primary "> Create account</button>
                    </form>

                    Already have an account? <Link to="/signin">Sign In</Link>
                    
                </div>
        
            </div>
        </div>

    );
};

export default Signup;