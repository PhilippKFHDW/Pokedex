# AbilityApi

All URIs are relative to */api*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getAbilities**](#getabilities) | **GET** /abilities | Get paginated abilities|
|[**getAbilityByIdentifier**](#getabilitybyidentifier) | **GET** /abilities/{identifier} | Get an ability by id or name|

# **getAbilities**
> AbilityPage getAbilities()


### Example

```typescript
import {
    AbilityApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AbilityApi(configuration);

let limit: number; //Maximum number of items to return (optional) (default to 20)
let offset: number; //Number of items to skip (optional) (default to 0)

const { status, data } = await apiInstance.getAbilities(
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

**AbilityPage**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A paginated list of abilities |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getAbilityByIdentifier**
> Ability getAbilityByIdentifier()


### Example

```typescript
import {
    AbilityApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AbilityApi(configuration);

let identifier: string; //Ability id or name (default to undefined)

const { status, data } = await apiInstance.getAbilityByIdentifier(
    identifier
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **identifier** | [**string**] | Ability id or name | defaults to undefined|


### Return type

**Ability**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ability found |  -  |
|**404** | Ability not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

