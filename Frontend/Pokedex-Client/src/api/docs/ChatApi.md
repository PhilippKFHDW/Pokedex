# ChatApi

All URIs are relative to */api*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**chat**](#chat) | **POST** /chat | Send a message to the AI|

# **chat**
> Message chat(message)


### Example

```typescript
import {
    ChatApi,
    Configuration,
    Message
} from './api';

const configuration = new Configuration();
const apiInstance = new ChatApi(configuration);

let message: Message; //

const { status, data } = await apiInstance.chat(
    message
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **message** | **Message**|  | |


### Return type

**Message**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | AI response message |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

