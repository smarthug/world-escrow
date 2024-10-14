export default function SellerLogic({ data }) {
    const { escrowCount, sellerAddress, buyerAddress, escrowUUID } = data


    return (
        <div>
            seller logic
            <div>{escrowCount}</div>
            <div>{sellerAddress}</div>
            <div>{buyerAddress}</div>
            <div>{escrowUUID} </div>
        </div>
    )

}