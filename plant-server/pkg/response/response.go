package response

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type DataResponse struct {
	Code int         `json:"code"`
	Msg  string      `json:"msg"`
	Data interface{} `json:"data,omitempty"`
}

func OK(c *gin.Context, data interface{}) {
	c.JSON(http.StatusOK, DataResponse{
		Code: 0,
		Msg:  "ok",
		Data: data,
	})
}

func Error(c *gin.Context, status int, msg string) {
	c.JSON(status, DataResponse{
		Code: status,
		Msg:  msg,
	})
}

