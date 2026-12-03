/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function(s, t) {

   let map1={};
   let map2={};

   for(i=0;i<=s.length;i++)
   {
    let a=s[i];
    let b=t[i];

    if(map1[a] && map1[a]!==b){
        return false;
    }
        if(map2[b]&&map2[b] !==a){
         return false;
        }
        map1[a]=b;
        map2[b]=a;
    }
       return true;
   
};