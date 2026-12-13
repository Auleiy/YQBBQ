import * as result from '../common/resulting';
import * as bodies from '../common/bodies';
import * as common_user from '../common/user';
import * as api from './api'

let userMap: Map<number, Promise<result.Result<bodies.GetUserResponse>>> = new Map();

export async function getUserData(id: number): Promise<result.Result<bodies.GetUserResponse>> {
    if (id === -1) {
        return (async () =>
            result.SuccessResult({ userData: common_user.AnonymousUser } as bodies.GetUserResponse))
        ();
    }

    const mapped = userMap.get(id);
    if (mapped)
        return mapped;

    const res: Promise<result.Result<bodies.GetUserResponse>> = api.getUser(id);
    userMap.set(id, res);
    return res;
}