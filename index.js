var input = document.getElementById("input")
var btn = document.getElementById("btn")
var h1 = document.getElementById("h1")

function klik(){
    var inputValue = input.value
    var a = inputValue.split(",").map(x => Math.floor(Number(x)))

    if(a.length != 4){
        alert("Input Tidak Valid")
        return
    }

    for(var i = 0; i < 4; i++){
        if(isNaN(a[i])){
            alert("Input Tidak Valid")
            return
        }

        if(a[i] < 1 || a[i] > 10){
            alert("Input Tidak Valid")
            return
        }
    }

    var b = [
        [a[0], a[1], a[2], a[3]], [a[0], a[1], a[3], a[2]], [a[0], a[2], a[1], a[3]],
        [a[0], a[2], a[3], a[1]], [a[0], a[3], a[1], a[2]], [a[0], a[3], a[2], a[1]],

        [a[1], a[0], a[2], a[3]], [a[1], a[0], a[3], a[2]], [a[1], a[2], a[0], a[3]],
        [a[1], a[2], a[3], a[0]], [a[1], a[3], a[0], a[2]], [a[1], a[3], a[2], a[0]],
        
        [a[2], a[0], a[1], a[3]], [a[2], a[0], a[3], a[1]], [a[2], a[1], a[0], a[3]],
        [a[2], a[1], a[3], a[0]], [a[2], a[3], a[0], a[1]], [a[2], a[3], a[1], a[0]],

        [a[3], a[0], a[1], a[2]], [a[3], a[0], a[2], a[1]], [a[3], a[1], a[0], a[2]],
        [a[3], a[1], a[2], a[0]], [a[3], a[2], a[0], a[1]], [a[3], a[2], a[1], a[0]],
    ]

    // ################################################################

    // INI ADALAH FUNGSI CEK KEMBAR UNTUK LIST PERMUTASI INPUT ATAU B
    // TARGET KITA HASILNYA 0, KARENA TIDAK BOLEH ADA LIST YANG SAMA ATAU BERULANG

    // function cekKembar(b){
    //     var kembar = 0
    //     for(var i = 0; i < b.length; i++){
    //         for(var j = i+1; j < b.length; j++){
    //             var counter = 0
    //             for(var k = 0; k < 4; k++){
    //                 if(b[i][k] == b[j][k]){
    //                     counter++
    //                 }
    //             }
    //             if(counter == 4){
    //                 kembar++
    //             }
    //         }
    //     }

    //     return kembar;
    // }

    // console.log(cekKembar(b))

    // ################################################################

    function add(x, y){ return x+y; }
    function sub(x, y){ return x-y; }
    function mul(x, y){ return x*y; }
    function div(x, y){ return x/y; }

    var o = [add, sub, mul, div]
    var q = []

    for(var i = 0; i < 4; i++){
        for(var j = 0; j < 4; j++){
            for(var k = 0; k < 4; k++){
                var temp = []
                
                temp.push(o[i])
                temp.push(o[j])
                temp.push(o[k])

                q.push(temp)
            }
        }
    }


    var hasil = []
    function search(){
        for(var i = 0; i < b.length; i++){
            for(var j = 0; j < q.length; j++){

                var o1 = q[j][0](b[i][0], b[i][1])
                var o2 = q[j][1](o1, b[i][2])
                var o3 = q[j][2](o2, b[i][3])

                if(o3 == 24){
                    hasil.push(b[i])
                    hasil.push(q[j])
                    return
                }

            }
        }
    }

    search()

    var text = ""

    if(hasil.length == 0){
        text = "No Result"
        h1.textContent = text
        h1.style.display ="block"
        return
    }


    var simbol = {
        add : " + ",
        sub : " - ",
        mul : " * ",
        div : " / "
    }

    var simbol1 = simbol[hasil[1][0].name]
    var simbol2 = simbol[hasil[1][1].name]
    var simbol3 = simbol[hasil[1][2].name]
    
    var number1 = String(hasil[0][0])
    var number2 = String(hasil[0][1])
    var number3 = String(hasil[0][2])
    var number4 = String(hasil[0][3])

    // Penambahan simbol () supaya mempermudah makna text
    if(simbol2 == " * " || simbol2 == " / "){
        if(simbol1 == " + " || simbol1 == " - "){
            text = "(" + number1 + simbol1 + number2 + ")" + simbol2 + number3 + simbol3 + number4
        } else {
            text = number1 + simbol1 + number2 + simbol2 + number3 + simbol3 + number4
        }
    } else if(simbol3 == " * " || simbol3 == " / "){
        if(simbol2 == " + " || simbol2 == " - "){
            text = "(" + number1 + simbol1 + number2 + simbol2 + number3 + ")" + simbol3 + number4
        } else {
            text = number1 + simbol1 + number2 + simbol2 + number3 + simbol3 + number4
        }
    } else {
        text = number1 + simbol1 + number2 + simbol2 + number3 + simbol3 + number4
    }    
    
    h1.textContent = text
    h1.style.display ="block"

}

btn.onclick = klik
