import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';

const Makepayment = () => {
    //import the data received from a product using useLocation
    const {product} = useLocation().state || {};
    
    //create hook to hold phone number
    const [phone , setPhone] = useState("");

    //hook for message
    const[message, setMessage] = useState("");

     //find images
        const img_url = "http://omburapatricia.alwaysdata.net/static/images/"


    //function to help  submit transaction
    const submit = async(e) => {
        e.preventDefault();

        //update the message to loading
        setMessage("Please wait as we process !");

        //store the updated hooks in a variable

        const  data = new FormData();
        data.append("phone",phone);
        data.append("amount" , product.product_cost);

        //host the data in the API for the transaction to occur
        const response = await axios.post("https://omburapatricia.alwaysdata.net/api/mpesa_payment", data);

        //set message to the transaction status
        setMessage("Please complete payment on phone");
    }




    return(
        <div className='container text-center'>
            <h1 className='text-success'>LIPA NA MPESA</h1>
            <hr/>
            <p> <img
                    src={img_url +product.product_photo}
                    className="product_img mt-4"
                    height={150}
                    className='images2'
                    /></p>
            <p className='title center'>Product Name: {product.product_name}</p>
            <p>Product Cost: {product.product_cost}</p>


            {/* FORM */}
            <form onSubmit={submit}>
                {message}
                <br/> 
                <input
                type='text'
                placeholder='Enter your phone number'
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                />
                
                <br/> <br/>
                {/* BUTTON*/}

                <button className='btn btn-success '>Make payment</button>


            </form>
            <br/>

            <a href='/' className='text-success'>Cancel order</a>
        </div>
    );
};
 
export default Makepayment;