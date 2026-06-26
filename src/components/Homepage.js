import "bootstrap/dist/css/bootstrap.min.css"; // used for UI styling
import axios from "axios"; //used for API access
import {useState, useEffect} from "react"; //used for state management
import {Link, useNavigate } from "react-router-dom"; //used for navigation


const Homepage = () => {
    // initialize the hooks
    const [products, setProducts] = useState([]) //by default it's an empty array
    const [loading, setLoading] = useState("") //used for updating the loading message
    const [error, setError] = useState("") //for error message

    // hook for navigation
    const navigation = useNavigate()

    // variable to specify where the images are located in the database
    const img_url = "http://omburapatricia.alwaysdata.net/static/images/"


    // function to help in retrieval of  data
    const getproducts = async () => {

        setLoading("Please wait, we are retrieving the products .. ");

        try {
            const response = await axios.get("http://omburapatricia.alwaysdata.net/api/get_product_details")

            setProducts(response.data)
            setLoading("")

        } catch(error) {
            setLoading(" ")
            setError("There was an error")
        }
    }

    // function to call the getproducts() function
    useEffect(() => {
        getproducts()
    }, []); // useEffect hook makes the getproducts function to run only once which only runs when the component has been fully loaded/ has finished loaded


    return (
        <div>
            <h4 className="heading1">NEED URGENT HELP?</h4>
            <br/>
            
            <div className="row">            
           
            
            {/* MY FIRST COLUMN FOR HELP */}
            <div className="col-md-2">
                {/* first card */}
                <div className="card shadow card-margin mycard">
                    <img
                    src="/images/prevent.jpg" 
                    alt="suicide hotline image"
                    height={100}/>
                    <div className="card-body">
                        <h6 className="mt-4 text-danger">HOTLINE</h6>
                        <b className="text-success underline">CONTACT : 0722178177</b>
                    </div>
                </div>
            </div>

            <div className="col-md-2">    

                <div className="card shadow card-margin mycard">
                    <img
                    src="/images/ambulance.jpg"
                    alt="911 distress call image"
                    height={100}/>
                    <div  className="card-body">
                        <h6 className="mt-4 text-danger">AMBULANCE</h6>
                        <b className="text-success underline">CONTACT : 112 / 999/ 911</b>
                    </div>
                </div>
            </div>

            <div className="col-md-2">    

                <div className="card shadow card-margin mycard">
                    <img
                    src="/images/gbv.jpg"
                    alt="911 distress call image"
                    height={100}/>
                    <div  className="card-body">
                        <h6 className="mt-4 text-danger">VIOLENCE</h6>
                        <b className="text-success underline">CONTACT : 112 / 999/ 911</b>
                    </div>
                </div>
            </div>

            <div className="col-md-2">    

                <div className="card shadow card-margin mycard">
                    <img
                    src="/images/Od.jpg"
                    alt="drug abuse image"
                    height={100}/>
                    <div  className="card-body">
                        <h6 className="mt-4 text-danger">OVERDOSE</h6>
                        <b className="text-success underline">CONTACT : 1192</b>
                    </div>
                </div>
            </div>

            <div className="col-md-2">    

                <div className="card shadow card-margin mycard">
                    <img
                    src="/images/cps3.jpg"
                    alt="911 distress call image"
                    height={100}/>
                    <div  className="card-body">
                        <h6 className="mt-4 text-danger">CHILD ABUSE</h6>
                        <b className="text-success underline">CONTACT CPS : 116</b>
                    </div>
                </div>
            </div>

            <div className="col-md-2">    

                <div className="card shadow card-margin mycard">
                    <img
                    src="/images/therapy3.jpg"
                    alt="therapy call image"
                    height={100}/>
                    <div  className="card-body">
                        <h6 className="mt-4 text-danger">TALK TO US </h6>
                        <b className="text-success">
                            <Link to='/talktous' className="text-success">CONTACT OUR SPECIALISTS</Link>
                        </b>
                    </div>
                </div>
       

            </div>
            </div>
            <br/>

            <hr/>
            <br/>

            <div className="row">
                <h3 className=" text-center heading" >WE ARE HERE TO HELP</h3>
                
                <div className="col-md-6">
                    
                    <div>
                        <img
                    src="/images/therapist_image.jpeg"
                    className="images2"
                    alt="911 distress call image"
                    height={350}
                    width={600}/>
                    </div>
                   
                    
                </div>

                <div className="col-md-6">
                    <br/> <br/> <br/>
                    <h3 className="text-secondary title">Mental health matters</h3>
                    <p className="text-success">We're here for you. Are you feeling stuck, stressed, or simply curious about your mental health? We've made getting support simple and affordable.<br/> <br/> We aim to pioneer mental health learning and training that inspires and equips the next generation of mental health caregivers in Africa..</p>

                    <button className="btn btn-outline-secondary mt-2 w-100">
                        <Link to='/talktous' className="text-success">Talk to us</Link>
                    </button>
                </div>

               

            </div>

            <br/>
            <br/>
            <hr/>
            <div className="row">
                <h2 className="title">Self help books</h2>
                <b className="text-primary heading">Be better today</b>
                <br/> <br/>

            {/* binding the success and the error messages */}

                {loading && <p className="text-dark">{loading}</p>}  
                {error && <p className="text-danger">{error}</p>}
                

                {products.map( (product) =>  (
                    <div className="col-md-3 justify-content-center mb-3" key={product.id}>
                    {/* card to display the product on the page */}
                        <div className="card shadow card-margin mycard2">
                            <img
                                src={img_url + product.product_photo}
                                alt={product.product_name}
                                className="product_img mt-4"
                                height={150}
                            />
                            <div className="card-body">
                                <h5 className="mt-2">{product.product_name}</h5>
                                {/* <p className="text-primary bg-light">{product.product_description}</p> */}
                                <p className="text-success">Ksh {product.product_cost}</p>

                                <button 
                                    className="btn btn-success button mt-2 w-100"
                                    onClick={() => navigation("/makepayment", {state: {product}})}
                                >Purchase Now</button>
                                
                            </div>
                        </div>

                    </div>
                ))}
            </div>

            <hr/>
            <br/>

            <div>
                <h3 className="text-center heading1">SUPPORT GROUPS AVAILABLE</h3>
                <br/> 
                <div className="row justify-content-center">
                    <div className="col-md-4">
                        <img
                        src="images/therapy4.jpg"
                        className="images2"
                        alt="Anxiety"
                        height={250}
                        width={400}/>

                        <p>Are you suffering from acute anxiety?</p>
                        <a href="/signup" className="text-center title text-success">Join our group today</a>

                    </div>

                    <div className="col-md-4">
                        <img
                        src="images/cps2.jpg"
                        className="images2"
                        alt="gbv"
                        height={250}
                        width={400}/>

                        <p>Are you a survivor of domestic violence?</p>

                        <a href="/signup" className="text-center title text-success">Join our group today</a>
                    </div>

                    <div className="col-md-4">
                        <img
                        src="images/DrugOverdose.jpg"
                        className="images2"
                        alt="Drug Abuse"
                        height={250}
                        width={400}/>

                        <p>Are you struggling with drug addiction?</p>

                        <a href="/signup" className="text-center title text-success">Join our group today</a>
                    </div>

                    
                </div>
            </div>

            <br/> <br/> 
            <hr/>
            <br/> <br/>

            <a href="#top">Back to the top</a>

            <div className ="row p-4 text-white myfooter">
                {/* <!-- col 1 starts here --> */}
                <div className="col-md-4 ">
                    <h4 className="text-center links">RAFIKII</h4>

                    <p className="text-success"><i> Rafikii </i> is your number 1 mental health assistant guide</p>

                    <p  className="heading1 center text-success">Our main offices are located in Nairobi Kenya .<br/>  For any queries conact us via: <br/> <br/> <a className="heading text-white" href='https://www.facebook.com'>Rafikii Assistant</a>
                        
                    </p>
                </div>
                {/* <!-- col 1 ends here --> */}

                {/* <!-- col 2 starts here --> */}
                <div className="col-md-4">
                    <h4 class="text-center text-info"> Contact us</h4>
                    {/* <!-- form starts here --> */}
                    <form>
                        <input type="email" placeholder="Enter your email.." className="form-control"/>
                        <br/>
                        <textarea name="" id="" placeholder="Leave a comment"></textarea>
                        <br/> <br/>
                        <input type="button" value="Send message" className="btn btn-secondary "/>
                    </form>
                    {/* <!-- form ends here  --> */}
                </div>
                {/* <!-- col 2 ends here  --> */}

                {/* <!-- col 3 starts here --> */}
                <div className="col-md-4">
                    <h4 className="text-center text-success">Stay connected with us</h4>
                    <br/>
                    &nbsp; &nbsp;
                    <a href="https://www.facebook.com">
                        <img src="images/fb.png" alt="Facebook icon"
                        height={75}
                        width={80}/>
                    </a>
                    &nbsp;
                    <a href="https://www.instagram.com" >
                        <img src="images/ig.jpg" alt="Instagram icon"
                        height={75}/>
                    </a>
                    &nbsp;
                    <a href="https://www.twitter.com">
                        <img src="images/twitter.jpg" alt="Twitter icon"
                        height={80}/>
                    </a>

                    <p className="text-dark">For any enquieries or repaires reach out to us via any socaial media platform above.<br/> <br/>
                        Rafikii, <i>Conversations save lives</i>
                    </p>
                </div>
                {/* <!--col 3 ends here  --> */}

            </div>
        </div>
    );
};

export default Homepage;
