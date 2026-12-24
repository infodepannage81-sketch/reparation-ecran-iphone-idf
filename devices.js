const Devices = (() => {
const versions = [
 [1,'(2007)'],[2,'3G'],[3,'3GS'],[4,'4'],[5,'4s'],[6,'5'],[7,'5c|5s'],[8,'6|6 Plus'],[9,'6s|6s Plus|SE (2016)'],[10,'7|7 Plus'],[11,'8|8 Plus|X'],[12,'XS|XS Max|XR'],[13,'11|11 Pro|11 Pro Max|SE (2020)'],[14,'12 mini|12|12 Pro|12 Pro Max'],[15,'13 mini|13|13 Pro|13 Pro Max|SE (2022)'],[16,'14|14 Plus|14 Pro|14 Pro Max'],[17,'15|15 Plus|15 Pro|15 Pro Max'],[18,'16|16 Plus|16 Pro|16 Pro Max|16e'],[26,'17|17 Pro|17 Pro Max|Air|17e'],[27,'18 Pro|18 Pro Max|Duo']
];
const ios = new Map(versions.flatMap(([n,group])=>group.split('|').map(m=>['iPhone '+m,n])));
const caption = name => ios.has(name) ? (ios.get(name)<4?'iPhone OS ':'iOS ')+ios.get(name) : '';
return {caption,models:[...ios.keys()]};
})();
