const express = require("express");
const createHttpError = require("http-errors");
//const { NotFoundError, DuplicateEntryError } = require("../models/errors");
const {
    getReceivedFriends,
    getSentReqFriends,
    deleteModule,
    searchByUsername,
    addNewFriends,
} = require("../models/friends");
const router = express.Router();

router.get("/", function (req, res, next) {
    getModules()
        .then(function (modules) {
            return res.json({ data: modules });
        })
        .catch(function (error) {
            next(error);
        });
});
router.get("/:code", function (req, res, next) {
    const code = req.params.code;
    getModule(code)
        .then(function (module) {
            return res.json({ data: module });
        })
        .catch(function (error) {
            if (error instanceof NotFoundError) {
                next(createHttpError(404, error.message));
            } else {
                next(error);
            }
        });
});

//3 handle the request
router.get("/", function (req, res, next) {
    const gameid = req.params.gameid;
    const userid = req.params.userid;
    getReceivedFriends(gameid, userid)
        //6
        .then(function (list) {
            return res.json({ data: list });
        })
        .catch(function (error) {
            next(error);
        });
});
//3 handle the request
router.get("/", function (req, res, next) {
    const gameid = req.params.gameid;
    const userid = req.params.userid;
    getSentReqFriends(gameid, userid)
        //6
        .then(function (list) {
            return res.json({ data: list });
        })
        .catch(function (error) {
            next(error);
        });
});
//3 handle the request
router.get("/:username", function (req, res, next) {
    const username = req.params.username;
    searchByUsername(username)
        .then(function (list) {
            return res.json({ data: list });
        })
        .catch(function (error) {
            next(error);
        });
});
//3 handle the request
router.post("/", function (req, res, next) {

    const { received_request, sent_request } = req.body;

    addNewFriends(received_request, sent_request)
        .then(function (list) {
            return res.json({ data: list });
        })
        .catch(function (error) {
            next(error);
        });
});

router.put("/:code", function (req, res, next) {
    const code = req.params.code;
    const credit = +req.body.credit;
    updateModule(code, credit)
        .then(function () {
            return res.sendStatus(200);
        })
        .catch(function (error) {
            if (error instanceof NotFoundError) {
                next(createHttpError(404, error.message));
            } else {
                next(error);
            }
        });
});
router.delete("/:code", function (req, res, next) {
    const code = req.params.code;
    const credit = +req.body.credit;
    deleteModule(code, credit)
        .then(function () {
            return res.sendStatus(200);
        })
        .catch(function (error) {
            if (error instanceof NotFoundError) {
                next(createHttpError(404, error.message));
            } else {
                next(error);
            }
        });
});

module.exports = router;
