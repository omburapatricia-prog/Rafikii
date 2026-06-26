import 'bootstrap/dist/css/bootstrap.css';
import { Link ,useNavigate} from 'react-router-dom';//used for routing or navigation 
// import axios from 'axios'; //USED FOR ACCESSING THE API 
// import {useState} from 'react';//used to manage state  


const Counsellors =() =>{


    

    return(
        <div >

            <h1 className='title text-center text-success'> What is RAFIKII?</h1>
            <div className='row bg-secondary'>
                
                <div className='col-md-6'>
                    <br/> <br/> <br/> <br/>
                    <p> <b><i>Rafikii</i> </b> is a pioneering youth mental health organisation that provides easily accessible, 
                    low-cost and stigma free meantal health care. Using our for-youth-by-youth approach, Rafikii trains young adults to deliver evidence based therapy focusing on growth mindset, affirmation and accessibilty</p>

                </div>

                <div className='col-md-6'>
                    <br/> <br/>
                    <img
                    src='images/therapy2.jpg'
                    className='images2'
                    alt='growth'
                    height={300}
                    width={550}/>

                    <br/> <br/>
                </div>
            </div>
            <br/>

            <h2 className='title'>OUR MISSION</h2>
            <div className='row'>
                <div className='col-md-6'>
                    <img 
                    src='images/therapy3.jpg'
                    className='images'
                    height={350}
                    width={600}/>
                </div>
                <br/>
                <br/>
                <div className='col-md-6'>
                    <br/> <br/>
                   <p className='text-white'> Rafikii deals with empowering youth and providing assistance to those struggling with mental crises and trauma.<br/>
                    Our community provides a platform for youth to interract and share past experiences to shed hope and light on those struggling to fight mental battles.
                    <br/>We aim to bring to light the growing mental crises amidst our youth and young adults. We offer support and care to those in need.   </p>

                    <h3 className='text-success center '>Are you in need of help?</h3>
                    
                     <button 
                        className="btn mybutton mt-2 w-100"
                        
                        > <Link to='/signup' className='btn btn-secondary mx-2'> JOIN US TODAY</Link>  { }
                    </button>
                </div>

            
            </div>
            <br/>
            <hr/>

             <div className=' bg-secondary row'>
                <br/>

                <i className='center title text-warning'>If you notice your loved one is struggling,contact rafiki</i>
                <div className='col-md-12 center'>
                    <br/> 
                    <img
                    src='images/help2.png'
                    height={300}
                    className='images2'/>

                    <br/> <br/> 

                    <b className='center title'>Conversations save lives</b>
                    <br/>
                </div>
                
            </div>
            <br/>
            <hr/>
    

            <div className='row bg-white'>
                <br/> <br/>
                <h3 className='title center heading'>Our partners</h3>
                <div className='col-md-3'>
                    &nbsp; &nbsp; &nbsp;
                    <img
                    src='images/KCPA.jpg'
                    alt='KCPA'
                    height={200}/>
                    <br/>
                    &nbsp; &nbsp; &nbsp;
                    <img
                    src='/images/befrienders.jpg'
                    alt='befrienders'
                    height={200}/>
                </div>

                <div className='col-md-3'>
                    &nbsp; &nbsp; &nbsp;
                    <img
                    src='/images/mental360.png'
                    alt='mental360.org'
                    height={150}/>
                    <br/> <br/> <br/>
                    &nbsp; &nbsp; &nbsp;
                    <img
                    src='/images/findahelpline.jpg'
                    alt='Find a helpline'
                    height={150}/>
                </div>

                <div className='col-md-3'>
                    &nbsp; &nbsp; &nbsp;
                    <img
                    src='images/KAPC.jpg'
                    alt='KCPA'
                    height={250}/>
                    &nbsp; &nbsp; &nbsp; &nbsp;
                    <img
                    src='/images/NEED.jpg'
                    alt='befrienders'
                    height={150}/>
                </div>

                <div className='col-md-3'>
                    &nbsp; &nbsp; &nbsp;
                    <img
                    src='images/health.jpg'
                    alt='health.org'
                    height={200}/>
                    <br/>
                    &nbsp; &nbsp; &nbsp; &nbsp;
                    <img
                    src='/images/PDO.png'
                    alt='befrienders'
                    height={200}/>
                </div>
            </div>
            <hr/>

            <a href="#top" className='title center'>Back to the top</a>

            <div className ="row p-4 text-white myfooter">
                {/* <!-- col 1 starts here --> */}
                <div className="col-md-4 ">
                    <h4 className="text-center title">RAFIKII</h4>

                    <p className="text-success "><i className='text-dark heading1'> Rafikii </i> is your number 1 mental health assistant guide</p>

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

export default Counsellors;