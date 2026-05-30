import './App.css';
import NftImage from './component/NftImage/NftImage';
import NftInfo from './component/NftInfo/NftInfo';
import NftPriceTime from './component/NftPriceTime/NftPriceTime';
import NftAuthor from './component/NftAuthor/NftAutor';
function App() {
  return (
<div className="app-container">
  <article className="nft-card-blank">
   <NftImage />
    <NftInfo />
    <NftPriceTime />
    <hr className="nft-card__divider" />
    <NftAuthor />
  </article>
</div>
  );
}
export default App;