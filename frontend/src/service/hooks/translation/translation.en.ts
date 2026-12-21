import FR from "./translation.fr";

const EN: typeof FR = {
  // Generic errors (frontend/src/service/calls/service.ts)
  all1: "Unexpected response format.",

  // user/login
  all10101: "Invalid input.",
  all10102: "Unknown login or wrong password.",

  // class/add
  all20101: "Invalid input.",
  all20102: "This code is already used by another class room.",
  all20103: "Database error while creating the class room.",
  all20401: "Invalid input.",
  all20402: "This class room does not exist.",
  all20403: "You are not the owner of this class room.",
  all20404: "Database error while deleting the class room.",
  all20501: "Invalid input.",
  all20502: "This class room does not exist.",
  all20503: "You are not the owner of this class room.",
  all20504: "Database error while sharing the screen.",
  all20601: "Invalid input.",
  all20602: "This class room does not exist.",

  // activity/result-set
  all30101: "Invalid input.",
  all30102: "This class room does not exist.",
  all30103: "This nickname is already used on another computer.",
  all30104: "Database error while storing the result.",

  // activity/result-all
  all30201: "Invalid input.",
  all30202: "This class room does not exist.",
  all30203: "You are not the owner of this class room.",

  // activity/clear
  all30301: "Invalid input.",
  all30302: "This class room does not exist.",
  all30303: "You are not the owner of this class room.",
  all30304: "Database error while deleting the results.",

  // activity/current
  all30401: "Invalid input.",
  all30402: "This class room does not exist.",

  // activity/current-set
  all30501: "Invalid input.",
  all30502: "This class room does not exist.",
  all30503: "You are not the owner of this class room.",
  all30504: "Database error while setting the current activity.",

  // activity/result-get
  all30601: "Invalid input.",
  all30602: "This class room does not exist.",
  all30603: "This nickname is already used on another computer.",
  all30604: "Database error while reading the result.",

  // activity/tree-get
  all30701: "Invalid input.",
  all30702: "This class room does not exist.",
  all30703: "You are not the owner of this class room.",

  // activity/tree-set
  all30801: "Invalid input.",
  all30802: "This class room does not exist.",
  all30803: "You are not the owner of this class room.",
  all30804: "Database error while saving the expanded folders.",

  // room/enter
  all40101: "Invalid input.",
  all40102: "This class room does not exist.",
  all40103: "Database error while entering the class room.",

  // room/students
  all40201: "Invalid input.",
  all40202: "This class room does not exist.",
  all40203: "You are not the owner of this class room.",

  // HTTP errors
  all413: "The file is too large for the server.",

  // file/delete
  all50301: "Invalid input.",
  all50302: "This file does not exist.",
  all50303: "You are not the owner of this file.",
  all50304: "Database error while deleting the file.",

  // file/notes-get
  all50601: "Invalid input.",
  all50602: "This class room does not exist.",
  all50603: "You are not the owner of this class room.",

  // file/notes-set
  all50701: "Invalid input.",
  all50702: "This class room does not exist.",
  all50703: "You are not the owner of this class room.",
  all50704: "Database error while saving the notes.",

  // file/upload-init
  all50801: "Invalid input.",
  all50802: "This folder does not exist.",
  all50803: "This file does not exist.",
  all50804: "You are not the owner of this folder.",
  all50805:
    "A file or a folder already has this name in this folder. To replace a file, use the replace button.",
  all50807: "The new file must have the same type as the replaced one.",
  all50808: "The file is too large (100 MB at most).",
  all50809: "Not enough space on the server, or unable to store the file.",
  all50810: "Database error while uploading the file.",

  // file/upload-chunk
  all50901: "Invalid input.",
  all50902: "This upload does not exist (or has expired).",
  all50903: "Invalid chunk of file.",
  all50904: "Unable to store the file on the server.",

  // file/upload-complete
  all51001: "Invalid input.",
  all51002: "This upload does not exist (or has expired).",
  all51003: "Some parts of the file are missing.",
  all51004: "A file or a folder already has this name in this folder.",
  all51005: "Unable to store the file on the server.",
  all51006: "Database error while saving the file.",

  // file/folder-create
  all51201: "Invalid input.",
  all51202: "The parent folder does not exist.",
  all51203: "You are not the owner of the parent folder.",
  all51204: "A file or a folder already has this name here.",
  all51205: "Database error while creating the folder.",

  // file/folder-update
  all51301: "Invalid input.",
  all51302: "This folder does not exist.",
  all51303: "You are not the owner of this folder.",
  all51304: "A file or a folder already has this name here.",
  all51305: "A folder cannot be moved into itself or into one of its sub-folders.",
  all51306: "Database error while updating the folder.",

  // file/folder-delete
  all51401: "Invalid input.",
  all51402: "This folder does not exist.",
  all51403: "You are not the owner of this folder.",
  all51404: "Database error while deleting the folder.",

  // file/folder-assign
  all51501: "Invalid input.",
  all51502: "This folder or one of these class rooms does not exist.",
  all51503: "You are not the owner of this folder or of one of these class rooms.",
  all51504: "Database error while assigning the folder.",

  // file/update
  all51601: "Invalid input.",
  all51602: "This file or folder does not exist.",
  all51603: "You are not the owner of this file or folder.",
  all51604: "A file or a folder already has this name here.",
  all51605: "Error while updating the file.",

  // file/classroom-tree
  all51701: "Invalid input.",
  all51702: "This class room does not exist.",
  all51703: "You cannot access the files of this class room.",

  // file/version
  all51801: "Invalid input.",
  all51802: "This class room does not exist.",
  all51803: "You cannot access these files.",
  // room/enter, room/check, room/seats, room/kick, class/update, written/*
  all20301: "Invalid input.",
  all20302: "This class room does not exist.",
  all20303: "You are not the owner of this class room.",
  all20304: "This code is already used by another class room.",
  all20305: "Database error.",
  all40104: "This nickname is already used by another student of this class room.",
  all40105: "The class room is full: ask your teacher.",
  all40301: "Invalid input.",
  all40302: "This class room does not exist.",
  all40401: "Invalid input.",
  all40402: "This class room does not exist.",
  all40403: "You are not the owner of this class room.",
  all40501: "Invalid input.",
  all40502: "This class room does not exist.",
  all40503: "You are not the owner of this class room.",
  all40504: "Database error.",
  all60201: "Invalid input.",
  all60202: "You already have a written production with this name.",
  all60203: "Database error.",
  all60301: "Invalid input.",
  all60302: "This written production does not exist.",
  all60303: "You are not the owner of this written production.",
  all60304: "You already have a written production with this name.",
  all60305: "Database error.",
  all60401: "Invalid input.",
  all60402: "This written production does not exist.",
  all60403: "You are not the owner of this written production.",
  all60404: "Database error.",
  all60501: "Invalid input.",
  all60502: "This class room does not exist.",
  all60503: "You are not the owner of this class room.",
  all60504: "This written production does not exist.",
  all60505: "You are not the owner of this written production.",
  all60506: "This written production is already assigned to this class room.",
  all60507: "Database error.",
  all60601: "Invalid input.",
  all60602: "This class room does not exist.",
  all60603: "You are not the owner of this class room.",
  all60604: "This written production does not exist.",
  all60605: "You are not the owner of this written production.",
  all60606: "This written production is not assigned to this class room.",
  all60607: "Database error.",
  all60701: "Invalid input.",
  all60702: "This class room does not exist.",
  all60703: "You are not the owner of this class room.",
  all60801: "Invalid input.",
  all60802: "This class room does not exist.",
  all60803: "You are not the owner of this class room.",
  all60804: "This written production does not exist.",
  all60805: "You are not the owner of this written production.",
  all60806: "This written production is not assigned to this class room.",
  all60807: "This action is not possible in the current state of the timer.",
  all60808: "Database error.",
  all60901: "Invalid input.",
  all60902: "This class room does not exist.",
  all60903: "You are not the owner of this class room.",
  all60904: "This written production does not exist.",
  all60905: "You are not the owner of this written production.",
  all60906: "This written production is not assigned to this class room.",
  all61001: "Invalid input.",
  all61002: "This class room does not exist.",
  all61003: "You are not the owner of this class room.",
  all61004: "This written production does not exist.",
  all61005: "You are not the owner of this written production.",
  all61006: "This written production is not assigned to this class room.",
  all61007: "Database error.",
  all61301: "Invalid input.",
  all61302: "This class room does not exist.",
  all61303: "This written production is not available in this class room.",
  all61304: "This written production is not the current activity.",
  all61401: "Invalid input.",
  all61402: "This class room does not exist.",
  all61403: "This written production is not available in this class room.",
  all61404: "You are not connected to this class room anymore.",
  all61405: "The exercise has not started yet.",
  all61406: "The files of this exercise have expired.",
  all61407: "This file is not expected.",
  all61408: "The file is too large (or empty).",
  all61409: "This type of file is not accepted.",
  all61410: "Not enough space on the server, or unable to store the file.",
  all61411: "Database error.",
  all61501: "Invalid input.",
  all61502: "This upload does not exist or has been cancelled.",
  all61503: "Invalid chunk of file.",
  all61504: "Unable to store the file on the server.",
  all61601: "Invalid input.",
  all61602: "This upload does not exist or has been cancelled.",
  all61603: "The file has not been completely sent.",
  all61604: "This type of file is not accepted.",
  all61605: "Unable to store the file on the server.",
  all61606: "Database error.",
  all61701: "Invalid input.",
  all61702: "This class room does not exist.",
  all61703: "This written production is not available in this class room.",
  all61704: "You are not connected to this class room anymore.",
  all61705: "Database error.",
  all61801: "Invalid input.",
  all61802: "This class room does not exist.",
  all61803: "You are not the owner of this class room.",
  all61804: "The list of written productions of this class room has changed. Please try again.",
  all61805: "Database error.",
  all61901: "Invalid input.",
  all61902: "This written production does not exist.",
  all61903: "You are not the owner of this written production.",
  all61904: "There are already 20 attached files: delete one before adding another.",
  all61905: "The file is too large (100 MB maximum) or empty.",
  all61906: "Not enough space on the server, or unable to store the file.",
  all61907: "Database error.",
  all62001: "Invalid input.",
  all62002: "This upload does not exist or has been cancelled.",
  all62003: "Invalid file chunk.",
  all62004: "Unable to store the file on the server.",
  all62101: "Invalid input.",
  all62102: "This upload does not exist or has been cancelled.",
  all62103: "The file has not been completely sent.",
  all62104: "Unable to store the file on the server.",
  all62105: "Database error.",
  all62201: "Invalid input.",
  all62202: "This attached file does not exist.",
  all62203: "You are not the owner of this attached file.",
  all62204: "Database error.",

  // access/add
  all70101: "Invalid data.",
  all70102: "Database error while creating the temporary access.",

  // access/delete
  all70301: "Invalid data.",
  all70302: "This temporary access does not exist.",
  all70303: "You are not the owner of this temporary access.",
  all70304: "Database error while deleting the temporary access.",

  // access/extend
  all70401: "Invalid data.",
  all70402: "This temporary access does not exist.",
  all70403: "You are not the owner of this temporary access.",
  all70404: "Database error while extending the temporary access.",

  // access/password
  all70701: "Invalid data.",
  all70702: "This temporary access does not exist.",
  all70703: "You are not the owner of this temporary access.",
  all70704: "Database error while changing the password of the temporary access.",

  // access/check
  all70501: "Invalid data.",
  all70502: "This temporary access does not exist.",
  all70503: "This temporary access has expired.",

  // access/open
  all70601: "Invalid data.",
  all70602: "This temporary access does not exist.",
  all70603: "This temporary access has expired.",
  all70604: "Wrong password.",

  // presentation/add
  all80201: "Invalid input.",
  all80202: "This folder does not exist.",
  all80203: "You are not the owner of this folder.",
  all80204: "Database error while creating the presentation.",

  // presentation/update
  all80301: "Invalid input.",
  all80302: "This presentation or folder does not exist.",
  all80303: "You are not the owner of this presentation or folder.",
  all80304: "Database error while updating the presentation.",

  // presentation/delete
  all80401: "Invalid input.",
  all80402: "This presentation does not exist.",
  all80403: "You are not the owner of this presentation.",
  all80404: "Database error while deleting the presentation.",

  // presentation/folder-add
  all80501: "Invalid input.",
  all80502: "The parent folder does not exist.",
  all80503: "You are not the owner of the parent folder.",
  all80504: "Database error while creating the folder.",

  // presentation/folder-update
  all80601: "Invalid input.",
  all80602: "This folder does not exist.",
  all80603: "You are not the owner of this folder.",
  all80604: "A folder cannot be moved into itself or into one of its sub-folders.",
  all80605: "Database error while updating the folder.",

  // presentation/folder-delete
  all80701: "Invalid input.",
  all80702: "This folder does not exist.",
  all80703: "You are not the owner of this folder.",
  all80704: "Database error while deleting the folder.",

  // presentation/slides
  all80801: "Invalid input.",
  all80802: "This presentation does not exist.",
  all80803: "You are not the owner of this presentation.",

  // presentation/slides-set
  all80901: "Invalid input.",
  all80902: "This presentation does not exist.",
  all80903: "You are not the owner of this presentation.",
  all80904: "The slides have been changed in another tab.",
  all80905: "Database error while saving the slides.",

  // presentation/image-add
  all81001: "Invalid input.",
  all81002: "This presentation does not exist.",
  all81003: "You are not the owner of this presentation.",
  all81004: "This image is too large.",
  all81005: "This type of image is not supported.",
  all81006: "Unable to store the image on the server.",
  all81007: "Database error while adding the image.",
  all81008: "The preview of the image is not valid.",
  all81201: "Invalid input.",
  all81202: "This presentation does not exist.",
  all81203: "You are not the owner of this presentation.",
  all81301: "Invalid input.",
  all81302: "This image does not exist.",
  all81303: "You are not the owner of this image.",
  all81304: "This image is too large.",
  all81305: "This type of image is not supported.",
  all81306: "Unable to store the image on the server.",
  all81307: "Database error while replacing the image.",
  all81308: "The preview of the image is not valid.",
  all81401: "Invalid input.",
  all81402: "This image does not exist.",
  all81403: "You are not the owner of this image.",
  all81404: "This image is used by a slide, or by the styles.",
  all81405: "Database error while deleting the image.",

  // presentation/broadcast
  all81501: "Invalid input.",
  all81502: "This class room does not exist.",
  all81503: "No presentation is broadcast in this class room.",

  // presentation/duplicate
  all81601: "Invalid input.",
  all81602: "This presentation does not exist.",
  all81603: "You are not the owner of this presentation.",
  all81604: "This folder already contains a presentation with this name.",
  all81605: "Unable to copy the images on the server.",
  all81606: "Database error while duplicating the presentation.",
};

export default EN;
