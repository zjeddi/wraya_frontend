import { inject } from '@angular/core';
import { CanActivateChildFn } from '@angular/router';
import { GroupSettingsService } from '../services/group-settings.service';
import { SessionService } from '../services/session.service';

export const groupSettingsGuard: CanActivateChildFn = async (childRoute) => {
  console.log('guard start', childRoute.paramMap.get('tid'));
  const tid = childRoute.paramMap.get('tid');
  if (!tid) return true;
  await inject(GroupSettingsService).ensureSettings(tid, false);
  console.log('guard done', inject(SessionService).groupData);
  return true;
};