import 'bootstrap/dist/css/bootstrap.css';
import { Link ,useNavigate} from 'react-router-dom';//used for routing or navigation 
import axios from 'axios'; //USED FOR ACCESSING THE API 
import {useState} from 'react';//used to manage state  


const Signin  =() =>{
    //define the hooks
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState('');
    

    const [loading , setLoading] = useState("");
    const [error, setError]= useState("");

    //hook for navigation
    const navigate = useNavigate()

    //function to help submit the data
    const submit= async(e) =>{
        e.preventDefault()//prevent default from submission

        setLoading('PLease wait as we log you in...')

        try{
            const data= new FormData();
            data.append("email", email);
            data.append('password' , password);

            //post data to the api
            const response = await axios.post("http://omburapatricia.alwaysdata.net/api/signin", data);

            setLoading('');

            //check if the respose has the user
            if(response.data.user) {
                //take us to the homepage
                navigate("/")
            }
            else{
                //USER NOT FOUND
                setError('Log in failed')
            }


        }catch(error){
            setLoading('');
            setError("There was a server error")
        }
    };




    return(
        <div className='bg-secondary'>
            <br/> <br/> <br/>
            <div className='row justify-content-center'>
                <div className='col-md-6 card shadow p-4 '>

                    <h2 className='text-primary'>Sign In</h2>

                    {/* form starts here */}
                    <form onSubmit={submit}>
                        {/* bind */}
                        {loading}
                        {error}
                        

                        
                        <input 
                        type='email'
                        placeholder='Enter your email'
                        className='form-control'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        />

                        <br/>

                        <input
                        type='password'
                        placeholder='Enter password '
                        className='form-control'
                        value={password}
                        onChange={(e)=> setPassword(e.target.value)}
                        required
                        />

                        <br/>
                        
                        <button type='submit' className='btn btn-primary w-100' >log In</button>

                    </form>

                    Don't have an account?<Link to="/signup">Sign up</Link>

                </div>
                
            </div>
            <div className='row justify-content-center'>
                <div className='col-md-6'>
                    <br/>
                    <br/>

                </div>


            </div>

        </div>

    );

};

export default Signin;