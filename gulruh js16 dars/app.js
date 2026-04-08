function fakeBin(x) {
    return x.split('').map(n => n < 5 ? '0' : '1').join('');


}

function fakeBin(x) {
    return x.split('').map(el => el >= 5 ? 1 : 0).join('')
}



fakeBin('123456712983498') // '000011100110011'

