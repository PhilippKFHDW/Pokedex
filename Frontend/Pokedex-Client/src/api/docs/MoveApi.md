# MoveApi

All URIs are relative to */api*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getMoveByIdentifier**](#getmovebyidentifier) | **GET** /moves/{identifier} | Get a move by id or name|
|[**getMoves**](#getmoves) | **GET** /moves | Get paginated moves|

# **getMoveByIdentifier**
> Move getMoveByIdentifier()


### Example

```typescript
import {
    MoveApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MoveApi(configuration);

let identifier: string; //Move id or name (default to undefined)

const { status, data } = await apiInstance.getMoveByIdentifier(
    identifier
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **identifier** | [**string**] | Move id or name | defaults to undefined|


### Return type

**Move**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Move found |  -  |
|**404** | Move not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getMoves**
> MovePage getMoves()


### Example

```typescript
import {
    MoveApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MoveApi(configuration);

let limit: number; //Maximum number of items to return (optional) (default to 20)
let offset: number; //Number of items to skip (optional) (default to 0)

const { status, data } = await apiInstance.getMoves(
    limit,
    offset
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**number**] | Maximum number of items to return | (optional) defaults to 20|
| **offset** | [**number**] | Number of items to skip | (optional) defaults to 0|


### Return type

**MovePage**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A paginated list of moves |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

