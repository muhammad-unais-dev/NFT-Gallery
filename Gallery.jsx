import { useState } from "react";
import { nfts } from "../data/nfts";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import NFTCard from "../components/NFTCard";
import NFTModal from "../components/NFTModal";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";

import useLocalStorage from "../hooks/useLocalStorage";

export default function Gallery() {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("");
  const [selected, setSelected] = useState(null);

  const [likes, setLikes] =
    useLocalStorage("likes", []);

  const [loading] = useState(false);

  const [page, setPage] = useState(1);
  const perPage = 8;

  const toggleLike = (id) => {
    setLikes(prev =>
      prev.includes(id)
      ? prev.filter(x => x !== id)
      : [...prev,id]
    );
  };

  const filtered = nfts
  .filter(n =>
     filter==="all"
     ? true
     : n.category===filter
   )
  .filter(n =>
      n.name
      .toLowerCase()
      .includes(search.toLowerCase())
   )
  .sort((a,b)=>{
      if(sort==="low")
         return a.price-b.price;

      if(sort==="high")
         return b.price-a.price;

      return 0;
   });

   const start=(page-1)*perPage;

   const paginated=
      filtered.slice(
         start,
         start+perPage
      );

return(

<div className="container">

   <Header />

   <SearchBar
      setSearch={setSearch}
   />

   <Filters
      setFilter={setFilter}
      setSort={setSort}
   />

{
loading ?

<Loader/>

:

<div className="grid">

{paginated.map((nft)=>(

<NFTCard
key={nft.id}
nft={nft}
liked={likes.includes(nft.id)}
onLike={()=>toggleLike(nft.id)}
onClick={()=>
setSelected(nft)
}
/>

))}

</div>

}

<Pagination
page={page}
setPage={setPage}
total={filtered.length}
perPage={perPage}
/>

{
selected && (

<NFTModal
nft={selected}
onClose={()=>
setSelected(null)
}
/>

)
}

</div>

)

}