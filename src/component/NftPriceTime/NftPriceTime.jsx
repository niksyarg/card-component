import React from 'react';
import './NftPriceTime.css';
import ethIcon from '/Combined Shape.svg';
import clockIcon from '/Clock.svg';

function NftPriceTime() {
    return (
        <div className="nft-price-time">
            <div className="nft-price">
                <img src={ethIcon} alt="ETH Icon" />
                <span>0.041 ETH</span>
            </div>
            <div className="nft-time">
                <img src={clockIcon} alt="Clock Icon" />
                <span>3 days left</span>
            </div>
        </div>
    );
}

export default NftPriceTime;