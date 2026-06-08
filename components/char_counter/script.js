const ta=document.getElementById('bio'),cnt=document.getElementById('cnt');ta.oninput=()=>{cnt.textContent=`${ta.value.length} / ${ta.maxLength}`;};
