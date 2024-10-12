import { useLoaderData } from "react-router-dom"

export default function EscrowById() {
    const data = useLoaderData()
    console.log(data)

    // destructure the data object
    // myaddress
    // opponentaddress
    // nftaddress
    // nftid
    // amount
    // status

    return (
        <div>
            <div>{data}</div>
            <h1>Escrow with opponent</h1>
            <ul>
                <li>received escrow offers</li>
                
            </ul>
        </div>
    )
}