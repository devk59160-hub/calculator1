    const input=document.getElementById('calculator')
    const btn=document.getElementsByClassName('button')
    const resul=document.getElementById('result')
    

    function datavalue(value){
      input.value+=value
      // console.log(input)
    }
    function clearvalue(){
      input.value=""
      resul.value=""
    }
    function data(){
      try {
        resul.value=eval(input.value)
      } catch (error) {
        resul.value='error'
      }
    }
    // function result(){
    //   resul.value+=value
    //   resul.value=eval(resul.value)
    // }

