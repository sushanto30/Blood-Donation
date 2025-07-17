import { useEffect, useState } from 'react';
 
 

const useDistrictUpazila = () => {

    const[districts , setDistricts]=useState([])
    const[upazilas , setupazilas]=useState([])

  const [selectedDistrictId, setSelectedDistrictId] = useState(null);
  const [filteredUpazilas, setFilteredUpazilas] = useState([]);


useEffect(()=>{

    
    fetch('/public/district.json')
    .then(res=> res.json())
    .then(data =>  setDistricts(data))



    fetch('/public/upazila.json')
    .then(res=> res.json())
    .then(data =>  setupazilas(data))

},[])

// console.log()


  useEffect(() => {
 
    if (selectedDistrictId) {
      const upazilaList = upazilas.filter(
        upazila => upazila.district_id === selectedDistrictId
      );
      setFilteredUpazilas(upazilaList);
    } else {
      setFilteredUpazilas([]);
    }
  }, [selectedDistrictId]);

  return {
    districts,
    filteredUpazilas,
    setSelectedDistrictId,
  };
};

export default useDistrictUpazila;
