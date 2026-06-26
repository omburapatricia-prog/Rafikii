import 'bootstrap/dist/css/bootstrap.css'; //used for styling UI
import { useState } from 'react'; //used for state management
import axios from 'axios';//used for API access


const Addproducts = ()=>{

    // create hooks
    const[product_name, setProductname]= useState("");
    const[product_description, setProductDescription] = useState("");
    const[product_cost, setProductCost] = useState("");
    const[product_photo, setProductPhoto ] = useState("");


    //hooks to show the information messages

    const[loading, setLoading] = useState("");
    const[error, setError] = useState("");
    const[success, setSuccess] = useState('');

    //funstion to help submit the data

    const submit= async(e) =>{
        e.preventDefault()//prevent js action like submission 

        //update loading 

        setLoading("Please wait ...")
        
        //create data object to store the data entered be the user
        const data = new FormData();
        data.append("product_name", product_name);
        data.append('product_description', product_description);
        data.append('product_cost' , product_cost);
        data.append('product_photo', product_photo);

        //post the data to the api

        try{
            const response = await axios.post("http://omburapatricia.alwaysdata.net/api/add_product", data);

            setLoading("");

            //update the message hookto successfully added to show the user
            setSuccess('Product uploaded successfully ')

            //clear the form input fields

            setProductname('');
            setProductDescription('');
            setProductCost('');
            setProductPhoto('');

        }catch(error){
            setError('Failed to upload product. please try again ')
        }
    };
    return(
        <div className='row justify-content-center mt-4 bg-success'>
            <div className='col-md-6 card shadow p-4 bg-black'>

            {/* form */}

                <form onSubmit={submit} className='bg-black'>
                    {/* product_name, product_description, product_cost, product_photo */}
                    
                    {/* bind the status messages */}
                    <h5>{loading}</h5>
                    <h5>{success}</h5>
                    <h5>{error}</h5>

                    <h3 className='upload'>Upload Products</h3>
                    <input 
                        type='text'
                        placeholder='Enter product name...'
                        className='form-control '
                        value={product_name}
                        onChange={(e) => setProductname(e.target.value)}
                        required
                    />
                    <br/>

                    <textarea
                        className='form-control'
                        placeholder='Describe your product'
                        value={product_description}
                        onChange={(e) => setProductDescription(e.target.value)}
                        required
                    ></textarea>

                    <br/>

                    <input 
                        type='number'
                        placeholder='Enter product cost'
                        className='form-control'
                        value={product_cost}
                        onChange={(e) => setProductCost(e.target.value)}
                        required/>

                    <br/>

                    <b>Browse/Upload product Image</b>

                    <input
                        type='file'
                        className='form-control'
                        accept='image/*'
                        onChange={(e) => setProductPhoto(e.target.files[0])}
                        required/>   

                    <br/>     



                    {/* SUBMIT BUTTON */}
                    <button 
                        className='btn btn-primary'
                        type='submit'>
                        Upload product</button>    

                </form>
                <br/>
                <br/>

            </div>
            <div className ="row bg-secondary p-4 text-white">
                {/* <!-- col 1 starts here --> */}
                <div className="col-md-4 ">
                    <h4 className="text-center">About us</h4>

                    <p>Luxury cars is your home of quality automobiles</p>

                    <p>we handle deliveries country wide.  For any queries conact us via: <br/>  <a href='https://www.facebook.com'>Luxury cars Limited</a>
                        
                    </p>
                </div>
                {/* <!-- col 1 ends here --> */}

                {/* <!-- col 2 starts here --> */}
                <div className="col-md-4">
                    <h4 class="text-center"> Contact us</h4>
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
                    <h4 className="text-center">Stay connected with us</h4>
                    <br/>
                    <a href="https://www.facebook.com">
                        <img src="images/fb.png" alt="Facebook icon"/>
                    </a>
                    &nbsp;
                    <a href="https://www.instagram.com" >
                        <img src="images/in.png" alt="Instagram icon"/>
                    </a>
                    <a href="https://www.twitter.com">
                        <img src="images/x.png" alt="Twitter icon"/>
                    </a>

                    <p className="text-dark">For any enquieries or repaires reach out to us via any socaial media platform above. <br/>
                        Luxury cars , your reliable car dealer
                    </p>
                </div>
                {/* <!--col 3 ends here  --> */}

            </div>
        </div>
    );
};

export default Addproducts;