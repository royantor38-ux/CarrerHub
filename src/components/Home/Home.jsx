import Banner from "../banner/Banner";
import Featuresjobs from "../featuresjobs/FeaturesJobs";
import CatagoryList from "../catagory/CatagoryList";


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <CatagoryList></CatagoryList>
            <Featuresjobs></Featuresjobs>
        </div>
    )
}

export default Home;