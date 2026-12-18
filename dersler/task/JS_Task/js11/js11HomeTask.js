const markalar = ["Toyota", "BMW", "Mercedes", "Hyundai", "Kia", "Toyota", "Lada", "BMW", "Hyundai", "Chevrolet"];

const modeller = ["Camry", "X5", "E 220", "Elantra", "Sportage", "Prado", "Niva", "520", "Tucson", "Cobalt"];

const iller = [2018, 2020, 2016, 2019, 2021, 2015, 2012, 2017, 2022, 2020];

const qiymetler = [32000, 68000, 41000, 22500, 35000, 45000, 9500, 39000, 38500, 16000];

const seherler = ["Bakı", "Bakı", "Gəncə", "Sumqayıt", "Bakı", "Şəki", "Lənkəran", "Gəncə", "Bakı", "Sumqayıt"];

const rengler = ["Ağ", "Qara", "Boz", "Göy", "Qırmızı", "Qara", "Yaşıl", "Ağ", "Boz", "Ağ"];

const yuruşler = [85000, 42000, 130000, 60000, 25000, 160000, 210000, 98000, 12000, 55000];

const avtomat = [true, true, true, true, true, false, false, true, true, false];

const saticilar = ["Elvin", "Murad", "Aysel", "Rəşad", "Nigar", "Tural", "Kamran", "Leyla", "Orxan", "Səbinə"];

const telefonlar = ["050 111 22 33", "055 222 33 44", "070 333 44 55", "051 444 55 66", "077 555 66 77", "050 666 77 88", "055 777 88 99", "070 888 99 00", "051 999 00 11", "077 000 11 22"];

let cards = document.getElementById('cards');

let search = document.getElementById('search');

function axtar(){
    let html = ''

    for (let i = 0; i < markalar.length; i++) {

        if (markalar[i].toLowerCase().includes(search.value.toLowerCase())){
            html += `
        <div id='cards' class="max-w-xs rounded-md shadow-md dark:bg-gray-50 dark:text-gray-800">
            <img src="https://mediaassets.pca.org/pages/pca/images/content/04-PCA-Porsche-911-GT3-RS.jpg" alt="" class="object-cover object-center w-full rounded-t-md h-72 dark:bg-gray-500">
            <div class="flex flex-col justify-between p-6 space-y-8">
                <div class="space-y-2">
                    <h2 class="text-3xl font-semibold tracking-wide">${markalar[i]}</h2>
                    <p class="dark:text-gray-800">${modeller[i]}</p>
                    <p class="dark:text-gray-800">${iller [i]}</p>
                    <p class="dark:text-gray-800">${qiymetler [i]}</p>
                    <p class="dark:text-gray-800">${seherler [i]}</p>
                    <p class="dark:text-gray-800">${rengler[i]}</p>
                    <p class="dark:text-gray-800">${yuruşler [i]}</p>
                    <p class="dark:text-gray-800">${avtomat [i]}</p>
                    <p class="dark:text-gray-800">${saticilar [i]}</p>
                    <p class="dark:text-gray-800">${telefonlar[i]}</p>
                </div>
                <button type="button" class="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md dark:bg-violet-600 dark:text-gray-50">Read more</button>
            </div>
        </div>`
        }

        cards.innerHTML = html;
    }
    if (html == '') cards.innerHTML = 'Elan yoxdur';
    else cards.innerHTML = html;

}

axtar()