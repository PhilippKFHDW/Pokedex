# TypeApi

All URIs are relative to */api*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getTypeByIdentifier**](#gettypebyidentifier) | **GET** /types/{identifier} | Get a type by id or name|
|[**getTypes**](#gettypes) | **GET** /types | Get paginated types|

# **getTypeByIdentifier**
> Type getTypeByIdentifier()


### Example

```typescript
import {
    TypeApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TypeApi(configuration);

let identifier: string; //Type id or name (default to undefined)

const { status, data } = await apiInstance.getTypeByIdentifier(
    identifier
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **identifier** | [**string**] | Type id or name | defaults to undefined|


### Return type

**Type**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Type found |  -  |
|**404** | Type not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getTypes**
> TypePage getTypes()


### Example

```typescript
import {
    TypeApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TypeApi(configuration);

let limit: number; //Maximum number of items to return (optional) (default to 20)
let offset: number; //Number of items to skip (optional) (default to 0)

const { status, data } = await apiInstance.getTypes(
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

**TypePage**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A paginated list of types |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

