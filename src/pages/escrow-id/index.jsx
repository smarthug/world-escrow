import { useEffect } from "react";
import { useLoaderData, useNavigate } from "react-router-dom"
import SellerLogic from "./SellerLogic";
import BuyerLogic from "./BuyerLogic";

export default function EscrowById() {
    const data = useLoaderData()
    // console.log(data)
    const { escrowCount, sellerAddress, buyerAddress, escrowUUID } = data

    const navigate = useNavigate();

    // destructure the data object
    // myaddress
    // opponentaddress
    // nftaddress
    // nftid
    // amount
    // status
    const myaddress = "0xfa6Cc5134a2e81a2F19113992Ef61F9BE81cafdE"
    // const isSeller = sellerAddress === myaddress
    // const isBuyer = buyerAddress === myaddress
    const isSeller = false
    const isBuyer = true
    console.log("isSeller", isSeller)
    console.log("isBuyer", isBuyer)

    useEffect(() => {

        // if (!isSeller && !isBuyer) {
        //     navigate('/error')
        // }
        // navigate('/error')
        if (!isSeller && !isBuyer) {
            console.log("you are not the seller or the buyer")
            throw new Error("you are not the seller or the buyer")
        }

        if (isSeller && isBuyer) {
            console.log("you are the seller and the buyer")
            throw new Error("you are the seller and the buyer")
        }


    }, [])


    return (
        <div>


            <div> {isSeller && <SellerLogic data={data} />} </div>
            <div> {isBuyer && <BuyerLogic data={data} />} </div>



        </div>
    )
}