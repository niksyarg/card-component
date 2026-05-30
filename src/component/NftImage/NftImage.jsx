import React from 'react';
import './NftImage.css';
import mainImage from '/Rectangle Copy.svg';
import viewIcon from   '/Eye.svg';
function NftImage() {
    return (
        <div className="nft-image-container">
            <img src={mainImage} alt="NFT" className="nft-image-img" />
            <div className="nft-image-overlay">
                <img src={viewIcon} alt="View Icon" className="nft-image-view-icon" />
        </div>
        </div>
    );
}

export default NftImage;