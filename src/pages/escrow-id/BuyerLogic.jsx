export default function BuyerLogic({ data }) {
    const { escrowCount, sellerAddress, buyerAddress, escrowUUID } = data


    return (
        <div>
            Buyer logic
            <div>{escrowCount}</div>
            <div>{sellerAddress}</div>
            <div>{buyerAddress}</div>
            <div>{escrowUUID} </div>
        </div>
    )

}