export default function formattingData(listData, nameRoute) {
    switch (nameRoute) {
        case "characters":
            listData = listData.map(i => i = `
                <div class="flex flex-col min-w-60 max-w-120">
                    <img src="${i.photoLink}" alt="Picture of ${i.name}" onerror="this.onerror=null; this.src='../Imgs/notFounds/characterNotFound.png';" 
                        class="object-top object-cover rounded-t-lg border-1 w-full h-90">
                    <div class="flex flex-col gap-2 rounded-b-lg border-x-1 border-b-1 p-3 ">
                        <p class="font-semibold text-[20px] text-center title">${i.name}</p>
                        <p><strong>Character type:</strong> ${i.category}</p>

                        ${i.pantheon ? `<p><strong>Pantheon:</strong> ${i.pantheon}</p>` : ""}
                        ${i.birthday ? `<p><strong>Birthday:</strong> ${i.birthday}</p>` : ""}
                        ${i.parents ? `<p><strong>Parents:</strong> 
                            ${i.parents.length < 2 ? `${i.parents[0]}` 
                                : `${i.parents[0]} and ${i.parents[1]}`}</p>` : ""}
                        ${i.camp ? `<p><strong>Camp:</strong> ${i.camp}</p>` : ""}
                        ${i.cabin ? `<p><strong>Number cabin:</strong> ${i.cabin}</p>` : ""}
                        
                        <p class="text-justify">${i.description}</p>
                    </div>
                </div>`);
            break;

        case "artifacts":
            listData = listData.map(i => i = `
                <div class="flex flex-col min-w-60 max-w-120">
                    <img src="${i.photoLink}" alt="Picture of ${i.name}" onerror="this.onerror=null; this.src='../Imgs/notFounds/artifactNotFound.png';"
                        class="rounded-t-lg border-1 w-full h-90 object-top object-cover">
                    <div class="flex flex-col gap-2 rounded-b-lg  border-x-1 border-b-1 p-3">
                        <p class="font-semibold text-[20px] text-center title">${i.name}</p>
                        <p class="text-justify">${i.description}</p>
                        <p class="flex flex-wrap gap-2 w-auto">${(i.category.map(a => a = `<span class="w-auto border rounded-lg py-1 px-2">
                            ${a.charAt(0).toUpperCase()+a.slice(1)}</span>`)).join("")}</p>
                    </div>
                </div>`);
            break;

        case "cabins":
            listData = listData.map(i => i = `
                <div class="flex flex-col min-w-60 max-w-120">
                    <img src="${i.photoLink}" alt="Picture of cabin ${i.cabinNumber}" onerror="this.onerror=null; this.src='../Imgs/notFounds/cabinNotFound.png';"
                        class="rounded-t-lg border-1 w-full h-90 object-top object-cover">
                    <div class="flex flex-col gap-2 rounded-b-lg  border-x-1 border-b-1 p-3 ">
                        <p class="font-semibold text-[20px] text-center title">Cabin ${i.cabinNumber}</p>
                        <p><strong>Divinity:</strong> ${i.divinity}</p>
                        ${i.members.length > 0 ? `<p><strong>Members:</strong> ${i.members.join(", ")}` : ""}</p>
                        <p class="text-justify">${i.description}</p>
                    </div>
                </div>`);
            break;

        case "places":
            listData = listData.map(i => i = `
                <div class="flex flex-col min-w-60 max-w-120">
                    <img src="${i.photoLink}" onerror="this.onerror=null; this.src='../Imgs/notFounds/placeNotFound.png';"
                        alt="Picture of ${i.name}" class="rounded-t-lg border-1 w-full h-90 object-top object-cover ">
                    <div class="flex flex-col gap-2 rounded-b-lg  border-x-1 border-b-1 p-3 ">
                        <p class="font-semibold text-[20px] text-center title">${i.name}</p>
                        <p><strong>Location:</strong> ${i.location}</p>
                        <p class="text-justify">${i.description}</p>
                    </div>
                </div>`);
            break;

        case "sagas/books":
            listData = listData.map(i => i = `
                <div class="flex flex-col min-w-60 max-w-120">
                    <img src="${i.photoLink}" alt="Picture of ${i.title}" onerror="this.onerror=null; this.src='../Imgs/notFounds/bookNotFound.png';"
                        class="object-top object-contain rounded-t-lg border-1 w-full h-90 bg-gray-100">
                    <div class="flex flex-col gap-2 rounded-b-lg  border-x-1 border-b-1 p-3 ">
                        <p class="font-semibold text-[20px] text-center title">${i.title}</p>
                        <p><strong>Author:</strong> ${i.author}</p>
                        <p><strong>Publication Date:</strong> ${i.publicationDate}</p>
                        <p><strong>Page Number:</strong> ${i.pagesNumber}</p>
                        <p class="text-justify">${i.synopsis}</p>
                    </div>
                </div>`);
            break;
    };

    return listData;
};