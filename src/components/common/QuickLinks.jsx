import { Link } from "react-router-dom";
import { Button } from "../ui/button";


const QuickLinks = () => {
    return (
        <div className="mx-100">
            <h1 className="text-4xl font-[500] my-15">Quick Links</h1>
            <div className="flex items-center gap-4 font-[400]">
                <Button>
                    <Link>Find a Store</Link>
                </Button>

                <Button>
                    <Link>Order Status</Link>
                </Button>

                <Button>
                    <Link>Shopping Help</Link>
                </Button>

                <Button>
                    <Link>Your Saves</Link>
                </Button>
            </div>
        </div>
    )
}


export default QuickLinks;