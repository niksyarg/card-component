import React from 'react';
import './NftAuthor.css';
import avatarImg from '/Oval.svg';

function NftAuthor() {
    return(
         <div className="nft-author-blank">
             <img src={avatarImg} alt="Jules Wyvern"  className="nft-author-avatar"/>
             <p className="nft-author-name">Creation of <span className="nft-author-name">Jules Wyvern</span>
             </p>
         </div>
    );
}
export default NftAuthor;