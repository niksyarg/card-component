import React from 'react';
import NftImage from '../../assets/images/nft-image.png';
import NftInfp from '../../assets/images/nft-info.png';
import NftPriceTime from '../../assets/images/nft-price-time.png';
import NftAuthor from '../../assets/images/nft-author.png';
import './NftCard.css';

function NftCard() {
    return (
        <div className="nft-card-blank">
            <NftImage />
            <NftInfo />
            <NftPriceTime />
            <NftAuthor />
        </div>
    );
}
 export default NftCard;